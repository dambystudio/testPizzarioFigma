import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const outputDirectory = "dist/spa";
const ssrDirectory = "dist/ssr";
const source = await readFile(join(outputDirectory, "index.html"), "utf8");
// Bundle SSR creato da `vite build --ssr client/entry-server.tsx`: serve solo qui, non viene pubblicato.
const { render, menuCategories, OWNER_NAME, PRIVACY_EMAIL } = await import(pathToFileURL(resolve(ssrDirectory, "entry-server.js")).href);

const withContent = (html, url) => html.replace('<div id="root"></div>', () => `<div id="root">${render(url)}</div>`);

// "4,50 €" → prezzo fisso; "1,50 € – 3,50 €" → intervallo; "da 18,00 €" → prezzo minimo.
function toOffer({ label, value }) {
  const amounts = (value.match(/\d+(?:,\d+)?/g) ?? []).map((amount) => amount.replace(",", "."));
  const offer = { "@type": "Offer", ...(label && { name: label }), priceCurrency: "EUR" };
  if (amounts.length > 1) {
    return { ...offer, priceSpecification: { "@type": "PriceSpecification", minPrice: amounts[0], maxPrice: amounts.at(-1), priceCurrency: "EUR" } };
  }
  if (/^da\s/i.test(value)) {
    return { ...offer, priceSpecification: { "@type": "PriceSpecification", minPrice: amounts[0], priceCurrency: "EUR" } };
  }
  return { ...offer, price: amounts[0] };
}

const escapeAttribute = (value) =>
  value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

function replaceMeta(html, selector, value) {
  const escaped = escapeAttribute(value);
  const expression = new RegExp(`(<meta\\s+(?:name|property)="${selector}"\\s+content=")[^"]*("\\s*\\/?>)`, "i");
  return html.replace(expression, `$1${escaped}$2`);
}

function createPage({ title, description, canonical, robots = "index, follow", ogType = "website" }) {
  let html = source.replace(/<title>[^<]*<\/title>/i, `<title>${title}</title>`);
  html = replaceMeta(html, "title", title);
  html = replaceMeta(html, "description", description);
  html = replaceMeta(html, "robots", robots);
  html = replaceMeta(html, "og:type", ogType);
  html = replaceMeta(html, "og:url", `https://pizzariosgr.it${canonical}`);
  html = replaceMeta(html, "og:title", title);
  html = replaceMeta(html, "og:description", description);
  html = replaceMeta(html, "twitter:url", `https://pizzariosgr.it${canonical}`);
  html = replaceMeta(html, "twitter:title", title);
  html = replaceMeta(html, "twitter:description", description);
  html = html.replace(/<link rel="canonical" href="[^"]*"\s*\/>/i, `<link rel="canonical" href="https://pizzariosgr.it${canonical}" />`);
  return html;
}

await writeFile(join(outputDirectory, "index.html"), withContent(source, "/"));

const menuDirectory = join(outputDirectory, "menu");
await mkdir(menuDirectory, { recursive: true });
const menuBreadcrumb = `
  <script type="application/ld+json">
    ${JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://pizzariosgr.it/" },
        { "@type": "ListItem", position: 2, name: "Menu", item: "https://pizzariosgr.it/menu/" },
      ],
    })}
  </script>
  <script type="application/ld+json">
    ${JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Menu",
      "@id": "https://pizzariosgr.it/menu/#menu",
      name: "Menu PizzaRio",
      url: "https://pizzariosgr.it/menu/",
      inLanguage: "it-IT",
      hasMenuSection: menuCategories.map((category) => ({
        "@type": "MenuSection",
        name: category.title,
        ...(category.subtitle && { description: category.subtitle }),
        hasMenuItem: category.items.map((item) => ({
          "@type": "MenuItem",
          name: item.name,
          ...(item.description && { description: item.description }),
          offers: item.prices.map(toOffer),
        })),
      })),
    })}
  </script>`;

const menuPage = createPage({
  title: "Menu PizzaRio: pizze, panini e prezzi | San Giovanni Rotondo",
  description: "Menu PizzaRio con pizze, panini, panzerotti, bevande e prezzi. Pizzeria italo-brasiliana a San Giovanni Rotondo: prenota o ordina da asporto.",
  canonical: "/menu/",
})
  .replace(/\s*<link rel="preload" as="image"[\s\S]*?\/>/gi, "")
  .replace("</head>", `${menuBreadcrumb}\n</head>`);
await writeFile(join(menuDirectory, "index.html"), withContent(menuPage, "/menu/"));

const privacyDirectory = join(outputDirectory, "privacy");
await mkdir(privacyDirectory, { recursive: true });
const privacyPage = createPage({
  title: "Privacy e cookie | PizzaRio San Giovanni Rotondo",
  description: "Come PizzaRio tratta i dati di chi visita pizzariosgr.it: statistiche anonime senza cookie, mappa Google su richiesta, contatti telefonici e diritti degli utenti.",
  canonical: "/privacy/",
}).replace(/\s*<link rel="preload" as="image"[\s\S]*?\/>/gi, "");
await writeFile(join(privacyDirectory, "index.html"), withContent(privacyPage, "/privacy/"));
if (!OWNER_NAME || !PRIVACY_EMAIL) {
  console.warn("⚠️  Pagina privacy: manca OWNER_NAME o PRIVACY_EMAIL in client/lib/business.ts.");
}

let notFound = createPage({
  title: "Pagina non trovata | PizzaRio",
  description: "La pagina richiesta non è disponibile.",
  canonical: "/404",
  robots: "noindex, nofollow",
});
notFound = notFound
  .replace(/\s*<link rel="canonical"[^>]*>/i, "")
  .replace(/\s*<link rel="preload" as="image"[\s\S]*?\/>/gi, "")
  .replace(/\s*<!-- Schema\.org Structured Data[\s\S]*?<\/script>/i, "\n\n  <!-- Structured data omitted on the 404 response -->");
await writeFile(join(outputDirectory, "404.html"), withContent(notFound, "/404"));

// La data di ultima modifica nella sitemap segue l'ultimo build.
const sitemapPath = join(outputDirectory, "sitemap.xml");
const today = new Date().toISOString().slice(0, 10);
await writeFile(sitemapPath, (await readFile(sitemapPath, "utf8")).replace(/<lastmod>[^<]*<\/lastmod>/g, `<lastmod>${today}</lastmod>`));

await rm(ssrDirectory, { recursive: true, force: true });

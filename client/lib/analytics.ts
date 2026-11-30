// Statistiche anonime con Umami: nessun cookie, nessun dato personale, quindi nessun banner di consenso.
// Si attivano solo se al build è impostata VITE_UMAMI_WEBSITE_ID (su Netlify: Site settings → Environment variables).

declare global {
  interface Window {
    umami?: { track: (event: string, data?: Record<string, string>) => void };
  }
}

const UMAMI_SCRIPT = "https://cloud.umami.is/script.js";

type TrackedClick = { event: string; data?: Record<string, string> };

// Da dove parte il clic (sezione della pagina), per capire quali pulsanti funzionano meglio.
function placeOf(element: Element) {
  if (element.closest("header")) return "barra-in-alto";
  if (element.closest("footer")) return "footer";
  return element.closest("section[id]")?.id || "pagina";
}

const socialNetworks: Record<string, string> = {
  "facebook.com": "facebook",
  "instagram.com": "instagram",
  "tiktok.com": "tiktok",
};

// Riconosce le azioni che interessano: chiamare, aprire il menu, chiedere le indicazioni, i social...
export function classifyClick(element: Element): TrackedClick | null {
  const link = element.closest("a");
  const button = element.closest("button");

  if (link) {
    const href = link.getAttribute("href") ?? "";
    const place = placeOf(link);
    if (link.hasAttribute("download")) return { event: "scarica-qr" };
    if (href.startsWith("tel:")) return { event: "chiamata", data: { da: place } };
    if (href === "/menu" || href.startsWith("/menu/")) return { event: "apri-menu", data: { da: place } };
    if (href.includes("google.com/maps")) return { event: "indicazioni", data: { da: place } };
    if (href === "#merenda") return { event: "banner-merenda" };
    const network = Object.keys(socialNetworks).find((domain) => href.includes(domain));
    if (network) return { event: "social", data: { rete: socialNetworks[network] } };
    if (href.startsWith("#") && link.closest('nav[aria-label="Vai a una categoria del menu"]')) {
      return { event: "categoria-menu", data: { categoria: link.textContent?.trim() ?? href } };
    }
    return null;
  }

  if (button?.textContent?.includes("Mostra la mappa")) return { event: "mostra-mappa" };
  return null;
}

export function startAnalytics() {
  const websiteId = import.meta.env.VITE_UMAMI_WEBSITE_ID;
  if (!websiteId) return;

  const script = document.createElement("script");
  script.defer = true;
  script.src = UMAMI_SCRIPT;
  script.dataset.websiteId = websiteId;
  script.dataset.domains = "pizzariosgr.it";
  document.head.appendChild(script);

  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const click = classifyClick(event.target);
    if (click) window.umami?.track(click.event, click.data);
  });
}

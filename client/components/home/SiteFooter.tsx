import { ADDRESS, PHONE, PHONE_DISPLAY, VAT_NUMBER } from '../../lib/business';
import { OPENING_HOURS } from '../../lib/opening-hours';
import { SocialLinks } from './SocialLinks';

const links = [
  { href: '#home', label: 'Home' },
  { href: '#chi-siamo', label: 'Chi siamo' },
  { href: '#pizze', label: 'Le nostre pizze' },
  { href: '/menu/', label: 'Menu completo' },
  { href: '#contatti', label: 'Contatti' },
];

export function SiteFooter() {
  return (
    <footer className="bg-pizzario-brown py-12 text-white lg:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <img
              src="/images/icons/logo-pizzario.webp"
              alt="PizzaRio"
              className="h-16 w-auto rounded-xl bg-pizzario-beige px-4 py-2 sm:h-20"
              loading="lazy"
              decoding="async"
              width="600"
              height="140"
            />
            <p className="mt-5 max-w-sm font-montserrat text-base leading-relaxed text-white/85">
              Dove lo spirito brasiliano e la cucina italiana si uniscono, tutte le sere a {ADDRESS.city}.
            </p>
            <div className="mt-6">
              <SocialLinks tone="light" />
            </div>
          </div>

          <nav aria-label="Link del sito">
            <h2 className="font-margarine text-2xl text-pizzario-green">Esplora</h2>
            <ul className="mt-4 space-y-2 font-montserrat text-base">
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-white/85 transition-colors hover:text-pizzario-green">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-margarine text-2xl text-pizzario-green">Contatti</h2>
            <ul className="mt-4 space-y-2 font-montserrat text-base text-white/85">
              <li>{ADDRESS.street}</li>
              <li>
                {ADDRESS.postalCode} {ADDRESS.city} ({ADDRESS.province})
              </li>
              <li>Tutte le sere {OPENING_HOURS.evening}</li>
              <li className="pt-2">
                <a href={`tel:${PHONE}`} className="font-bold text-white transition-colors hover:text-pizzario-green">
                  {PHONE_DISPLAY}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 md:flex-row md:items-center">
          <p className="font-montserrat text-sm text-white/70">
            © <span suppressHydrationWarning>{new Date().getFullYear()}</span> PizzaRio. Tutti i diritti riservati.
            {VAT_NUMBER && <> · P.IVA {VAT_NUMBER}</>}
            {' · '}
            <a href="/privacy/" className="underline decoration-white/30 underline-offset-4 transition-colors hover:text-pizzario-green">
              Privacy e cookie
            </a>
          </p>
          <a
            href="https://linktr.ee/dambystudio"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 font-montserrat text-sm text-white/70 transition-opacity hover:opacity-80"
          >
            Realizzato da
            <img
              src="/images/icons/logoDambyStudio.webp"
              alt=""
              className="h-8 w-auto"
              loading="lazy"
              decoding="async"
              width="150"
              height="145"
            />
            <span className="font-semibold text-white">DambyStudio</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

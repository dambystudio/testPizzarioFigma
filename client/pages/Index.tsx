import { useState, useEffect } from 'react';
import { Phone } from 'lucide-react';
import { MerendaBanner } from '../components/MerendaBanner';
import { OpeningStatus } from '../components/OpeningStatus';
import { Seo } from '../components/Seo';
import { AboutSection } from '../components/home/AboutSection';
import { PizzaSection } from '../components/home/PizzaSection';
import { MerendaSection } from '../components/home/MerendaSection';
import { ContactSection } from '../components/home/ContactSection';
import { SiteFooter } from '../components/home/SiteFooter';
import { PHONE, PHONE_DISPLAY } from '../lib/business';
import { useMerendaNotice } from '../lib/merenda';
import { revealDelay, useReveal } from '../hooks/use-reveal';

// Flag per mostrare/nascondere la sezione Promo Estate (impostare su `true` per riattivarla in futuro)
const SHOW_SUMMER_PROMO = false;

const navLinks = [
  { href: '#chi-siamo', label: 'Chi siamo' },
  { href: '#pizze', label: 'Le pizze' },
  { href: '/menu/', label: 'Menu' },
  { href: '#contatti', label: 'Contatti' },
];

export default function Index() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const merenda = useMerendaNotice();
  useReveal();

  // Gestione scroll to top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="w-full overflow-x-hidden">
      <Seo
        title="PizzaRio | Pizzeria Italo-Brasiliana a San Giovanni Rotondo"
        description="Scopri PizzaRio, la pizzeria dove la tradizione italiana incontra lo spirito brasiliano. Pizza artigianale con ingredienti freschi a San Giovanni Rotondo (FG). Prenota ora!"
        canonical="/"
        ogType="restaurant"
      />
      {/* Navbar fissa: logo, link, pulsante Chiama e (in periodo scolastico) la striscia merenda */}
      <header className="fixed top-0 left-0 right-0 z-50 shadow-md">
        <nav aria-label="Principale" className="bg-pizzario-beige">
          <div className="container mx-auto px-4 sm:px-6 lg:px-12 py-3">
            <div className="flex items-center justify-between gap-4">
              <a href="#home" className="flex items-center">
                <img
                  src="/src/assets/icons/pizzariologo 1_9.webp"
                  alt="PizzaRio, torna all'inizio"
                  className="h-10 sm:h-12 lg:h-14 w-auto"
                  loading="eager"
                  decoding="async"
                  width="600"
                  height="140"
                />
              </a>

              <div className="hidden md:flex items-center gap-6 lg:gap-8 font-montserrat text-pizzario-brown font-semibold">
                {navLinks.map((link) => (
                  <a key={link.href} href={link.href} className="hover:text-pizzario-green-dark transition-colors">
                    {link.label}
                  </a>
                ))}
                <a
                  href={`tel:${PHONE}`}
                  className="group inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full bg-pizzario-red px-5 text-white transition-[background-color,transform] hover:-translate-y-0.5 hover:bg-pizzario-brown active:translate-y-0 active:scale-[0.97]"
                >
                  <Phone className="size-4 transition-transform group-hover:-rotate-12" aria-hidden="true" />
                  {PHONE_DISPLAY}
                </a>
              </div>

              <div className="flex items-center gap-2 md:hidden">
                <a
                  href={`tel:${PHONE}`}
                  className="flex size-11 items-center justify-center rounded-full bg-pizzario-red text-white transition-transform active:scale-90"
                  aria-label={`Chiama PizzaRio al ${PHONE_DISPLAY}`}
                >
                  <Phone className="size-5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="p-2 rounded-lg hover:bg-pizzario-green/10 transition-colors"
                  aria-label={mobileMenuOpen ? 'Chiudi il menu di navigazione' : 'Apri il menu di navigazione'}
                  aria-expanded={mobileMenuOpen}
                >
                  <svg
                    className="w-6 h-6 text-pizzario-brown"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    {mobileMenuOpen ? (
                      <path d="M6 18L18 6M6 6l12 12" />
                    ) : (
                      <path d="M4 6h16M4 12h16M4 18h16" />
                    )}
                  </svg>
                </button>
              </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {mobileMenuOpen && (
              <div className="md:hidden mt-4 pb-4 space-y-1 border-t border-pizzario-green/20 pt-4">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block font-montserrat text-lg text-pizzario-brown font-semibold hover:text-pizzario-green-dark transition-colors py-2"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </nav>
        {merenda.visible && <MerendaBanner onDismiss={merenda.dismiss} />}
      </header>

      <OpeningStatus />

      <main>
        <h1 className="sr-only">PizzaRio, pizzeria italo-brasiliana a San Giovanni Rotondo</h1>

      {/* Promozione estiva: primo contenuto visibile (disattivata temporaneamente, riattivabile impostando SHOW_SUMMER_PROMO = true) */}
      {SHOW_SUMMER_PROMO && (
        <section id="home" aria-labelledby="promo-estate-title" className="bg-pizzario-red px-4 pb-10 pt-32 sm:px-6 sm:pb-14 sm:pt-36 lg:py-16">
          <div className="mx-auto grid max-w-6xl items-center gap-7 lg:grid-cols-[1fr_0.72fr] lg:gap-12">
            <div className="max-w-2xl text-white">
              <p className="font-montserrat text-xs font-bold uppercase tracking-[0.18em] text-white/80">Promo estate</p>
              <h2 id="promo-estate-title" className="mt-3 font-margarine text-4xl leading-tight sm:text-5xl lg:text-6xl">La domenica, pizza con vista mare</h2>
              <p className="mt-4 max-w-prose font-montserrat text-base leading-relaxed text-white/90 sm:text-lg">Ogni domenica, fino al 31 agosto, dalle 7:30 alle 11: pizza da portare al mare.</p>
              <a href="tel:+393880993921" className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 font-montserrat font-bold text-pizzario-red shadow-xl transition hover:-translate-y-0.5 hover:bg-pizzario-beige focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Info e prenotazioni: 388 099 3921</a>
            </div>
            <img
              src="/src/assets/promotions/promo-estate-2026-320.webp"
              srcSet="/src/assets/promotions/promo-estate-2026-320.webp 320w, /src/assets/promotions/promo-estate-2026-480.webp 480w, /src/assets/promotions/promo-estate-2026-640.webp 640w"
              sizes="(min-width: 1024px) 384px, (min-width: 640px) 320px, 272px"
              alt="Locandina della promozione estiva PizzaRio: pizza da portare al mare ogni domenica dalle 7:30 alle 11."
              className="mx-auto aspect-[3/4] w-full max-w-[17rem] rounded-[2rem] border-4 border-white/25 object-cover shadow-2xl sm:max-w-xs lg:max-w-sm"
              loading="eager"
              decoding="async"
              width="640"
              height="853"
              fetchPriority="high"
            />
          </div>
        </section>
      )}

      {/* Hero Section - Ottimizzato per mobile */}
      <section id={SHOW_SUMMER_PROMO ? undefined : 'home'} className={`relative bg-pizzario-beige overflow-hidden ${!SHOW_SUMMER_PROMO ? (merenda.visible ? 'pt-[100px] sm:pt-[116px]' : 'pt-16 sm:pt-20') : ''}`}>
        {/* MOBILE LAYOUT - struttura verticale */}
        <div className="sm:hidden flex flex-col min-h-screen">
          {/* Parte superiore beige con logo, testo e pulsanti */}
          <div className="flex-1 flex flex-col justify-center px-6 py-8">
            {/* Logo centrato */}
            <div className="reveal w-full max-w-[260px] mx-auto mb-4">
              <img
                src="/src/assets/icons/pizzariologo 1_9.webp"
                alt="PizzaRio Logo"
                className="w-full h-auto"
                fetchPriority={SHOW_SUMMER_PROMO ? undefined : 'high'}
                loading={SHOW_SUMMER_PROMO ? 'lazy' : 'eager'}
                decoding="async"
                width="600"
                height="140"
              />
            </div>

            {/* Welcome Text centrato */}
            <p className="reveal text-pizzario-brown text-sm leading-relaxed font-montserrat font-normal text-center max-w-[320px] mx-auto" style={revealDelay(1, 120)}>
              Benvenuti da PizzaRio, dove lo spirito brasiliano e la cucina italiana si uniscono insieme per creare un'indimenticabile esperienza culinaria
            </p>

            {/* CTA Buttons centrati */}
            <div className="reveal flex flex-col gap-3 mt-6 px-4" style={revealDelay(2, 120)}>
              <a
                href="/menu/"
                className="inline-flex items-center justify-center px-6 py-3 bg-pizzario-green text-white text-sm font-montserrat font-semibold rounded-full shadow-lg"
              >
                Scopri il Menu
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
              <a
                href="#contatti"
                className="inline-flex items-center justify-center px-6 py-3 bg-white border-2 border-pizzario-green text-pizzario-green text-sm font-montserrat font-semibold rounded-full shadow-lg"
              >
                Contattaci
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Parte inferiore verde con pizza */}
          <div className="relative">
            {/* Sfondo verde che occupa tutta la larghezza */}
            <div className="bg-pizzario-green w-full pt-6 pb-10 px-0" style={{ clipPath: 'ellipse(85% 100% at 50% 100%)' }}>
              <div className="w-full px-0">
                <img
                  src="/src/assets/icons/fotoPizzaBrasileHome.webp"
                  alt="Pizza brasiliana con bandiera del Brasile - PizzaRio San Giovanni Rotondo"
                  className="hero-pizza-in w-full h-auto drop-shadow-2xl"
                  fetchPriority={SHOW_SUMMER_PROMO ? undefined : 'high'}
                  loading={SHOW_SUMMER_PROMO ? 'lazy' : 'eager'}
                  decoding="async"
                  width="800"
                  height="800"
                />
              </div>
            </div>
          </div>
        </div>

        {/* DESKTOP LAYOUT - originale con diagonal shape */}
        <div className="hidden sm:block relative w-full min-h-screen">
          <div className="flex items-center min-h-screen">
            <div className="container mx-auto px-8 lg:px-16 xl:px-20 py-12 lg:py-16 relative z-20">
              {/* Logo e testo sulla sinistra */}
              <div className="max-w-[55%] lg:max-w-[45%] xl:max-w-[42%]">
                {/* Logo */}
                <div className="reveal w-full max-w-[400px] lg:max-w-[550px] xl:max-w-[600px] mb-6 lg:mb-8">
                  <img
                    src="/src/assets/icons/pizzariologo 1_9.webp"
                    alt="PizzaRio Logo"
                    className="w-full h-auto"
                    fetchPriority={SHOW_SUMMER_PROMO ? undefined : 'high'}
                    loading={SHOW_SUMMER_PROMO ? 'lazy' : 'eager'}
                    decoding="async"
                    width="600"
                    height="140"
                  />
                </div>

                {/* Welcome Text */}
                <p className="reveal text-pizzario-brown text-base md:text-lg lg:text-2xl xl:text-[26px] leading-relaxed font-montserrat font-normal max-w-[550px] mt-4 lg:mt-6" style={revealDelay(1, 120)}>
                  Benvenuti da PizzaRio, dove lo spirito brasiliano e la cucina italiana si uniscono insieme per creare un'indimenticabile esperienza culinaria
                </p>

                {/* CTA Buttons */}
                <div className="reveal flex flex-row flex-wrap gap-5 mt-10 lg:mt-12" style={revealDelay(2, 120)}>
                  <a
                    href="/menu/"
                    className="inline-flex items-center justify-center whitespace-nowrap px-8 lg:px-10 py-4 lg:py-5 bg-pizzario-green text-white text-base lg:text-xl font-montserrat font-semibold rounded-full hover:bg-pizzario-green/90 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    Scopri il Menu
                    <svg className="w-5 h-5 lg:w-6 lg:h-6 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </a>
                  <a
                    href="#contatti"
                    className="inline-flex items-center justify-center whitespace-nowrap px-8 lg:px-10 py-4 lg:py-5 bg-white border-2 border-pizzario-green text-pizzario-green text-base lg:text-xl font-montserrat font-semibold rounded-full hover:bg-pizzario-green hover:text-white hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] transition-all duration-300 shadow-lg"
                  >
                    Contattaci
                    <svg className="w-5 h-5 lg:w-6 lg:h-6 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Green diagonal shape */}
            <div className="absolute top-0 right-0 bottom-0 w-[48%] md:w-[50%] lg:w-[50%] z-10" style={{ clipPath: 'polygon(30% 0, 100% 0, 100% 100%, 0% 100%)' }}>
              <svg className="absolute top-0 right-0 h-full w-auto min-w-full" viewBox="0 0 1000 1080" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                <path d="M1000 0L300 0L0 1080H1000V0Z" fill="#6DBA6D" />
              </svg>

              {/* Pizza Image */}
              <div className="absolute right-0 top-[40%] -translate-y-1/2 w-[95%] lg:w-[97%] max-w-none z-20">
                <img
                  src="/src/assets/icons/fotoPizzaBrasileHome.webp"
                  alt="Pizza brasiliana con bandiera del Brasile - PizzaRio San Giovanni Rotondo"
                  className="hero-pizza-in w-full h-auto drop-shadow-2xl"
                  fetchPriority={SHOW_SUMMER_PROMO ? undefined : 'high'}
                  loading={SHOW_SUMMER_PROMO ? 'lazy' : 'eager'}
                  decoding="async"
                  width="800"
                  height="800"
                />
              </div>
            </div>

            {/* Decorative green blob - bottom left */}
            <div className="absolute bottom-[8%] left-0 w-16 h-24 lg:w-20 lg:h-28 xl:w-24 xl:h-32 z-5">
              <img
                src="/src/assets/icons/poligonoVerde.webp"
                alt=""
                className="w-full h-full object-contain"
                loading="lazy"
                decoding="async"
                width="100"
                height="109"
              />
            </div>
          </div>
        </div>
      </section>

      <AboutSection />
      <PizzaSection />
      <MerendaSection />
      <ContactSection />

      </main>

      <SiteFooter />

      {/* Scroll to Top Button - ottimizzato per mobile */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-4 right-4 sm:bottom-8 sm:right-8 z-50 w-11 h-11 sm:w-12 sm:h-12 bg-pizzario-green-dark text-white rounded-full shadow-lg hover:bg-pizzario-red transition-colors flex items-center justify-center"
          aria-label="Torna su"
        >
          <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      )}
    </div>
  );
}

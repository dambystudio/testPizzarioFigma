import { useState } from 'react';
import { Clock, MapPin, Navigation, Phone } from 'lucide-react';
import { ADDRESS, MAPS_DIRECTIONS_URL, MAPS_EMBED_URL, PHONE, PHONE_DISPLAY } from '../../lib/business';
import { isSchoolSeason } from '../../lib/merenda';
import { OPENING_HOURS } from '../../lib/opening-hours';
import { SocialLinks } from './SocialLinks';
import { revealDelay } from '../../hooks/use-reveal';

export function ContactSection() {
  // La mappa di Google si carica solo su richiesta, così non parte nessun cookie di terze parti senza un clic.
  const [showMap, setShowMap] = useState(false);

  return (
    <section id="contatti" aria-labelledby="contatti-title" className="scroll-mt-24 bg-pizzario-beige py-16 sm:py-20 lg:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        <div className="mb-10 flex items-center gap-4 lg:mb-14">
          <h2 id="contatti-title" className="reveal font-margarine text-4xl text-pizzario-brown sm:text-5xl lg:text-6xl">
            Vieni a trovarci
          </h2>
          <img
            src="/images/icons/IconaTelefono.webp"
            alt=""
            className="w-12 sm:w-14"
            loading="lazy"
            decoding="async"
            width="100"
            height="112"
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_1.15fr] lg:gap-10">
          <div className="flex flex-col gap-4">
            {/* Azione principale: chiamare */}
            <a
              href={`tel:${PHONE}`}
              style={revealDelay(1)}
              className="reveal group flex items-center gap-4 rounded-2xl bg-pizzario-red p-5 text-white hover:bg-pizzario-brown sm:p-6"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110">
                <Phone className="size-6" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-montserrat text-sm font-semibold text-white/85">Prenotazioni, asporto e allergeni</span>
                <span className="block whitespace-nowrap font-margarine text-3xl sm:text-4xl">{PHONE_DISPLAY}</span>
              </span>
            </a>
            <p style={revealDelay(1)} className="reveal -mt-1 px-1 font-montserrat text-sm text-pizzario-brown/80">
              Solo ritiro in pizzeria: al momento non facciamo consegne a domicilio.
            </p>

            <div style={revealDelay(2)} className="reveal rounded-2xl bg-white/70 p-5 sm:p-6">
              <div className="flex items-start gap-4">
                <MapPin className="mt-1 size-6 shrink-0 text-pizzario-green-dark" aria-hidden="true" />
                <div>
                  <h3 className="font-margarine text-2xl text-pizzario-green-dark">Indirizzo</h3>
                  <p className="mt-1 font-montserrat text-base leading-relaxed text-pizzario-brown">
                    {ADDRESS.street}
                    <br />
                    {ADDRESS.postalCode} {ADDRESS.city} ({ADDRESS.province})
                  </p>
                  <a
                    href={MAPS_DIRECTIONS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 font-montserrat text-sm font-bold text-pizzario-red underline decoration-pizzario-red/40 underline-offset-4"
                  >
                    <Navigation className="size-4" aria-hidden="true" />
                    Indicazioni stradali
                  </a>
                </div>
              </div>
            </div>

            <div style={revealDelay(3)} className="reveal rounded-2xl bg-white/70 p-5 sm:p-6">
              <div className="flex items-start gap-4">
                <Clock className="mt-1 size-6 shrink-0 text-pizzario-green-dark" aria-hidden="true" />
                <div className="w-full">
                  <h3 className="font-margarine text-2xl text-pizzario-green-dark">Orari</h3>
                  <dl className="mt-2 grid gap-2 font-montserrat text-base text-pizzario-brown">
                    <div className="flex justify-between gap-4">
                      <dt>Tutte le sere</dt>
                      <dd className="font-bold tabular-nums">{OPENING_HOURS.evening}</dd>
                    </div>
                    {isSchoolSeason() && (
                      <div className="flex justify-between gap-4">
                        <dt>Mattina, giorni di scuola</dt>
                        <dd className="font-bold tabular-nums">merenda dalle 8:00</dd>
                      </div>
                    )}
                  </dl>
                </div>
              </div>
            </div>

            <div style={revealDelay(4)} className="reveal flex flex-wrap items-center gap-4 pt-2">
              <span className="font-margarine text-2xl text-pizzario-brown">Seguici</span>
              <SocialLinks />
            </div>
          </div>

          <div style={revealDelay(2)} className={`reveal reveal-zoom relative overflow-hidden rounded-[2rem] bg-pizzario-green-dark ${showMap ? 'min-h-[320px]' : ''} lg:min-h-0`}>
            {showMap ? (
              <iframe
                src={MAPS_EMBED_URL}
                className="absolute inset-0 size-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Mappa di PizzaRio"
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-5 p-6 text-center text-white sm:p-8 lg:absolute lg:inset-0">
                <span className="flex size-16 items-center justify-center rounded-full bg-white/15">
                  <MapPin className="size-8" aria-hidden="true" />
                </span>
                <p className="font-margarine text-2xl leading-snug sm:text-3xl">
                  {ADDRESS.street}
                  <br />
                  {ADDRESS.city}
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setShowMap(true)}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 font-montserrat text-sm font-bold text-pizzario-green-dark transition-colors hover:bg-pizzario-beige"
                  >
                    <MapPin className="size-4" aria-hidden="true" />
                    Mostra la mappa
                  </button>
                  <a
                    href={MAPS_DIRECTIONS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white/15 px-5 font-montserrat text-sm font-bold text-white transition-colors hover:bg-white/25"
                  >
                    <Navigation className="size-4" aria-hidden="true" />
                    Apri in Google Maps
                  </a>
                </div>
                <p className="font-montserrat text-xs text-white/70">
                  La mappa è fornita da Google e si carica solo dopo il clic.{' '}
                  <a href="/privacy/" className="underline underline-offset-2 hover:text-white">Privacy</a>
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

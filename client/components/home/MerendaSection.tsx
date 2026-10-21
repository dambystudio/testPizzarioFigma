import { Backpack, Phone } from 'lucide-react';
import { PHONE, PHONE_DISPLAY } from '../../lib/business';
import { isSchoolSeason } from '../../lib/merenda';
import { revealDelay } from '../../hooks/use-reveal';

export function MerendaSection() {
  if (!isSchoolSeason()) return null;

  return (
    <section id="merenda" aria-labelledby="merenda-title" className="scroll-mt-28 bg-pizzario-beige px-4 pt-16 sm:px-6 lg:px-12 lg:pt-24">
      <div className="reveal container mx-auto flex flex-col gap-6 rounded-[2rem] bg-pizzario-yellow p-6 sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <div className="flex items-start gap-5">
          <span style={revealDelay(3)} className="reveal reveal-zoom flex size-14 shrink-0 items-center justify-center rounded-full bg-pizzario-brown text-pizzario-yellow">
            <Backpack className="size-7" aria-hidden="true" />
          </span>
          <div>
            <h2 id="merenda-title" className="font-margarine text-3xl text-pizzario-brown sm:text-4xl">
              Merenda scolastica dalle 8:00
            </h2>
            <p className="mt-2 max-w-2xl font-montserrat text-base leading-relaxed text-pizzario-brown sm:text-lg">
              Nei giorni di scuola prepariamo prodotti dolci e salati per i bambini delle elementari.
              Chiamaci per ordini e quantità.
            </p>
          </div>
        </div>
        <a
          href={`tel:${PHONE}`}
          className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-pizzario-brown px-6 font-montserrat font-bold text-white transition-[background-color,transform] hover:-translate-y-0.5 hover:bg-pizzario-red active:translate-y-0 active:scale-[0.97]"
        >
          <Phone className="size-5 transition-transform group-hover:-rotate-12" aria-hidden="true" />
          {PHONE_DISPLAY}
        </a>
      </div>
    </section>
  );
}

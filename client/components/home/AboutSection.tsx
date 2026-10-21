import { Flame, Heart, Leaf, Music } from 'lucide-react';
import { revealDelay } from '../../hooks/use-reveal';

const values = [
  {
    icon: Flame,
    title: 'Tradizione italiana',
    text: "Impasti a lievitazione naturale e ricette della pizza italiana, fatte come si deve.",
  },
  {
    icon: Music,
    title: 'Spirito brasiliano',
    text: "L'allegria e i colori del Brasile, in sala e nel piatto.",
  },
  {
    icon: Leaf,
    title: 'Ingredienti freschi',
    text: 'Mozzarella, pomodoro e verdure scelti ogni giorno.',
  },
  {
    icon: Heart,
    title: 'Per tutti',
    text: 'Al piatto, in formato Max da dividere o da portare a casa.',
  },
];

export function AboutSection() {
  return (
    <section id="chi-siamo" aria-labelledby="chi-siamo-title" className="scroll-mt-24 bg-pizzario-beige py-16 sm:py-20 lg:py-28">
      <div className="container mx-auto grid items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:px-12">
        <div>
          <h2 id="chi-siamo-title" className="reveal font-margarine text-4xl text-pizzario-brown sm:text-5xl lg:text-6xl">
            Chi siamo
          </h2>
          <p style={revealDelay(1)} className="reveal mt-5 max-w-xl font-montserrat text-lg leading-relaxed text-pizzario-brown sm:text-xl">
            Nel cuore di San Giovanni Rotondo, PizzaRio nasce dall'incontro di due culture: la passione e
            l'allegria del Brasile con la maestria e la tradizione della pizza italiana.
          </p>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {values.map(({ icon: Icon, title, text }, index) => (
              <li key={title} style={revealDelay(index + 2)} className="reveal group rounded-2xl bg-white/70 p-5 transition-colors hover:bg-white">
                <span className="flex size-11 items-center justify-center rounded-full bg-pizzario-green text-white transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-margarine text-2xl text-pizzario-green-dark">{title}</h3>
                <p className="mt-1 font-montserrat text-base leading-relaxed text-pizzario-brown">{text}</p>
              </li>
            ))}
          </ul>
        </div>

        <div style={revealDelay(2)} className="reveal reveal-zoom relative mx-auto w-full max-w-md lg:max-w-[520px]">
          <img
            src="/src/assets/icons/pizza1.webp"
            srcSet="/src/assets/icons/pizza1-optimized.webp 420w, /src/assets/icons/pizza1.webp 1006w"
            sizes="(min-width: 1024px) 45vw, 90vw"
            alt="Calzone appena sfornato con il cornicione dorato"
            className="aspect-[4/3] w-full rounded-[2rem] object-cover lg:aspect-[5/6] lg:max-h-[600px]"
            loading="lazy"
            decoding="async"
            width="1006"
            height="1020"
          />
          <img
            src="/src/assets/icons/bandieraBrasile.webp"
            alt=""
            className="absolute -bottom-6 -left-4 w-28 drop-shadow-xl sm:w-36 lg:-left-10"
            loading="lazy"
            decoding="async"
            width="300"
            height="300"
          />
          <img
            src="/src/assets/icons/fotoPomodoro.webp"
            alt=""
            className="absolute -right-3 -top-6 w-16 rotate-12 sm:w-20"
            loading="lazy"
            decoding="async"
            width="100"
            height="100"
          />
        </div>
      </div>
    </section>
  );
}

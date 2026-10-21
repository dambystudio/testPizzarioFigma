import { ArrowRight } from 'lucide-react';
import { menuCategories } from '../../data/menu';
import { revealDelay } from '../../hooks/use-reveal';

const FEATURED = ['Margherita', 'Diavola', 'Capricciosa', '4 formaggi', 'Bufalina', 'Mortazza'];

const pizzas = menuCategories.find((category) => category.id === 'pizze')?.items ?? [];
const featured = FEATURED.map((name) => pizzas.find((item) => item.name === name)).filter(
  (item): item is (typeof pizzas)[number] => Boolean(item),
);

const price = (item: (typeof pizzas)[number], label: string) =>
  item.prices.find((p) => p.label === label)?.value ?? '';

const mortazza = pizzas.find((item) => item.name === 'Mortazza');

const photos = [
  { file: 'pizza3', width: 765, height: 1020, alt: 'Pizza Mortazza con mortadella, stracciatella e granella di pistacchio' },
  { file: 'pizza2', width: 1360, height: 1020, alt: 'Pizza con impasto scuro, frutti di mare, rucola e pomodorino' },
  { file: 'pizza5', width: 765, height: 1020, alt: 'Pizzette con impasto scuro, olive e cipolla' },
  { file: 'pizza4', width: 765, height: 1020, alt: 'Pizza con impasto scuro, olive e salsa rosa' },
];

function Wave({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      className={`block h-12 w-full lg:h-20 ${flip ? 'rotate-180' : ''}`}
      viewBox="0 0 1920 120"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0 60C80 20 160 0 240 20s160 80 240 80 160-80 240-80 160 80 240 80 160-80 240-80 160 80 240 80 160-80 240-80 160 40 240 40V120H0Z"
        className="fill-pizzario-red"
      />
    </svg>
  );
}

export function PizzaSection() {
  const [hero, ...rest] = photos;

  return (
    <section id="pizze" aria-labelledby="pizze-title" className="scroll-mt-24 bg-pizzario-beige pt-6">
      <div className="container mx-auto mb-8 flex flex-col gap-4 px-4 sm:px-6 lg:mb-10 lg:flex-row lg:items-end lg:justify-between lg:px-12">
        <div className="flex items-center gap-4">
          <h2 id="pizze-title" className="reveal font-margarine text-4xl text-pizzario-brown sm:text-5xl lg:text-6xl">
            Le nostre pizze
          </h2>
          <img
            src="/src/assets/icons/fotoPizzaIconaDisegnata.webp"
            alt=""
            className="size-12 object-contain sm:size-16"
            loading="lazy"
            decoding="async"
            width="100"
            height="100"
          />
        </div>
        <p style={revealDelay(1)} className="reveal max-w-md font-montserrat text-lg leading-relaxed text-pizzario-brown">
          Ogni pizza al piatto o in formato Max da dividere. Ecco qualche assaggio dal nostro forno.
        </p>
      </div>

      <Wave />
      <div className="-my-px bg-pizzario-red py-12 lg:py-16">
        <div className="container mx-auto grid gap-10 px-4 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:gap-12 lg:px-12">
          {/* Foto vere dal forno */}
          <div className="grid grid-cols-6 content-start gap-3 sm:gap-4">
            <figure className="reveal reveal-zoom group relative col-span-6 overflow-hidden rounded-2xl">
              <img
                src={`/src/assets/icons/${hero.file}.webp`}
                srcSet={`/src/assets/icons/${hero.file}-optimized.webp 420w, /src/assets/icons/${hero.file}.webp ${hero.width}w`}
                sizes="(min-width: 1024px) 50vw, 100vw"
                alt={hero.alt}
                className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                loading="lazy"
                decoding="async"
                width={hero.width}
                height={hero.height}
              />
              <figcaption className="absolute bottom-3 left-3 rounded-full bg-pizzario-beige px-4 py-2 font-montserrat text-sm font-bold text-pizzario-brown">
                Mortazza{mortazza && ` · ${price(mortazza, 'Al piatto')}`}
              </figcaption>
            </figure>
            {rest.map((photo, index) => (
              <div key={photo.file} style={revealDelay(index + 1, 100)} className="reveal reveal-zoom group col-span-2 overflow-hidden rounded-2xl">
              <img
                src={`/src/assets/icons/${photo.file}-optimized.webp`}
                srcSet={`/src/assets/icons/${photo.file}-optimized.webp 420w, /src/assets/icons/${photo.file}.webp ${photo.width}w`}
                sizes="(min-width: 1024px) 17vw, 33vw"
                alt={photo.alt}
                className="aspect-square w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                loading="lazy"
                decoding="async"
                width={photo.width}
                height={photo.height}
              />
              </div>
            ))}
          </div>

          {/* Assaggio di menu con i prezzi veri presi dai dati del menu */}
          <div style={revealDelay(2)} className="reveal flex flex-col rounded-[2rem] bg-pizzario-beige p-6 sm:p-8">
            <div className="flex items-end justify-between gap-4 pb-2">
              <h3 className="font-margarine text-3xl text-pizzario-red sm:text-4xl">Dal menu</h3>
              <div className="grid grid-cols-2 gap-4 text-right font-montserrat text-xs font-bold text-pizzario-brown/70 sm:gap-6">
                <span className="w-14">Piatto</span>
                <span className="w-14">Max</span>
              </div>
            </div>
            <ul className="divide-y divide-pizzario-brown/10">
              {featured.map((item, index) => (
                <li
                  key={item.name}
                  style={revealDelay(index + 4, 70)}
                  className="reveal group flex items-baseline justify-between gap-4 py-3"
                >
                  <div className="min-w-0">
                    <p className="font-margarine text-xl text-pizzario-brown transition-colors group-hover:text-pizzario-red sm:text-2xl">{item.name}</p>
                    <p className="font-montserrat text-sm leading-snug text-pizzario-brown/80">{item.description}</p>
                  </div>
                  <div className="grid shrink-0 grid-cols-2 gap-4 text-right font-montserrat font-bold tabular-nums text-pizzario-brown sm:gap-6">
                    <span className="w-14 whitespace-nowrap">{price(item, 'Al piatto').replace(' €', '')}</span>
                    <span className="w-14 whitespace-nowrap text-pizzario-red">{price(item, 'Max').replace(' €', '')}</span>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              {menuCategories.slice(1, 5).map((category) => (
                <a
                  key={category.id}
                  href={`/menu/#${category.id}`}
                  className="rounded-full bg-white px-4 py-2 font-montserrat text-sm font-semibold text-pizzario-brown transition-[background-color,color,transform] hover:-translate-y-0.5 hover:bg-pizzario-green-dark hover:text-white active:scale-95"
                >
                  {category.title}
                </a>
              ))}
            </div>

            <a
              href="/menu/"
              className="group mt-6 inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-pizzario-green-dark px-6 font-montserrat font-bold text-white transition-[background-color,transform] hover:-translate-y-0.5 hover:bg-pizzario-brown active:translate-y-0 active:scale-[0.97] sm:self-start"
            >
              Vedi il menu completo
              <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
      <Wave flip />
    </section>
  );
}

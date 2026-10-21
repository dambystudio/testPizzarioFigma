import { Backpack, X } from 'lucide-react';

// Striscia sottile dentro la navbar fissa: non copre più la hero e rimanda alla sezione merenda.
export function MerendaBanner({ onDismiss }: { onDismiss: () => void }) {
  return (
    <div className="bg-pizzario-yellow text-pizzario-brown">
      <div className="container mx-auto flex h-9 items-center justify-between gap-3 px-4 sm:px-6 lg:px-12">
        <a href="#merenda" className="flex min-w-0 items-center gap-2 font-montserrat text-xs font-semibold sm:text-sm">
          <Backpack className="size-4 shrink-0" aria-hidden="true" />
          <span className="truncate">
            <strong>Merenda scolastica dalle 8:00</strong>
            <span className="hidden sm:inline"> · dolce e salato per i bambini delle elementari</span>
          </span>
        </a>
        <button
          type="button"
          onClick={onDismiss}
          className="-mr-1 rounded-full p-1 transition-colors hover:bg-pizzario-brown/10"
          aria-label="Chiudi avviso merenda"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

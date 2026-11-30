import { useEffect, useState } from 'react';
import { getOpeningStatus, OPENING_HOURS } from '../lib/opening-hours';
import { isSchoolSeason } from '../lib/merenda';

const formatNextOpening = (date: Date) => new Intl.DateTimeFormat('it-IT', {
  timeZone: OPENING_HOURS.timeZone,
  weekday: 'long', hour: '2-digit', minute: '2-digit',
}).format(date);

export function OpeningStatus() {
  // Parte vuoto: la pagina è prerenderizzata al build, quindi l'ora vera si conosce solo nel browser.
  const [now, setNow] = useState<Date | null>(null);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    setNow(new Date());
    let interval: number;
    const startInterval = window.setTimeout(() => {
      setNow(new Date());
      interval = window.setInterval(() => setNow(new Date()), 60_000);
    }, 60_000 - (Date.now() % 60_000));
    const refresh = () => setNow(new Date());
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.clearTimeout(startInterval);
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);

  if (!now) return null;
  const status = getOpeningStatus(now);

  return (
    <div className="fixed bottom-4 left-4 z-40 font-montserrat sm:bottom-6 sm:left-6" aria-live="polite">
      {expanded && (
        <div id="opening-status-details" className="absolute bottom-full left-0 mb-2 w-[min(20rem,calc(100vw-2rem))] space-y-1 rounded-2xl border border-pizzario-green/15 bg-pizzario-beige p-4 text-xs text-pizzario-brown shadow-xl">
          <p><strong>Tutte le sere:</strong> {OPENING_HOURS.evening}</p>
          {isSchoolSeason(now) && <p><strong>Mattina, giorni di scuola:</strong> merenda dalle 8:00</p>}
          {!status.isOpen && status.nextOpening && <p className="pt-1"><strong>Prossima apertura:</strong> {formatNextOpening(status.nextOpening.date)}</p>}
          <p className="pt-1 text-[11px] italic">Orari in tempo reale · fuso {OPENING_HOURS.timeZone}</p>
        </div>
      )}
      <button
        type="button"
        onClick={() => setExpanded((value) => !value)}
        aria-expanded={expanded}
        aria-controls="opening-status-details"
        aria-label={`${status.isOpen ? 'Aperto ora' : 'Chiuso ora'}. ${expanded ? 'Nascondi' : 'Mostra'} gli orari`}
        className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 py-2 text-xs font-bold shadow-lg transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pizzario-green ${status.isOpen ? 'bg-pizzario-green-dark text-white' : 'bg-pizzario-beige text-pizzario-red ring-1 ring-pizzario-red/15'}`}
      >
        <span className="relative flex h-2 w-2" aria-hidden="true">
          {status.isOpen && <span className="absolute inline-flex h-full w-full rounded-full bg-current opacity-75 motion-safe:animate-ping" />}
          <span className="relative inline-flex h-2 w-2 rounded-full bg-current" />
        </span>
        {status.isOpen ? 'Aperto ora' : 'Chiuso ora'}
        <span className="text-[10px] opacity-70" aria-hidden="true">{expanded ? '↓' : '↑'}</span>
      </button>
    </div>
  );
}

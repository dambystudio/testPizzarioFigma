import { useEffect, type CSSProperties } from 'react';

// Ritardo progressivo per far entrare gli elementi uno dopo l'altro.
export const revealDelay = (index: number, step = 80): CSSProperties =>
  ({ '--reveal-delay': `${index * step}ms` }) as CSSProperties;

// Mostra ogni elemento .reveal la prima volta che entra nello schermo.
export function useReveal() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('.reveal:not(.is-visible)'));
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.1 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

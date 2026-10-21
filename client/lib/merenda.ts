import { useEffect, useState } from 'react';

const DISMISS_KEY = 'merendaBannerDismissed';

// La merenda scolastica segue l'anno scolastico: da settembre a inizio giugno.
export const isSchoolSeason = (date: Date = new Date()) => {
  const month = date.getMonth();
  return month >= 8 || month <= 4 || (month === 5 && date.getDate() <= 10);
};

export function useMerendaNotice() {
  const [visible, setVisible] = useState(() => isSchoolSeason());

  useEffect(() => {
    if (!visible) return;
    try {
      if (sessionStorage.getItem(DISMISS_KEY)) setVisible(false);
    } catch {
      // sessionStorage non disponibile (navigazione privata): il banner resta visibile.
    }
  }, []);

  const dismiss = () => {
    setVisible(false);
    try {
      sessionStorage.setItem(DISMISS_KEY, 'true');
    } catch {
      // ignora
    }
  };

  return { visible, dismiss };
}

import { useEffect, useState } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../config/firebase';
import { DEFAULT_RATES } from '../config/tripConfig';

export function useTripRates() {
  const [rates, setRates] = useState(DEFAULT_RATES);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'config', 'tripRates'), (snap) => {
      setRates(snap.exists() ? { ...DEFAULT_RATES, ...snap.data() } : DEFAULT_RATES);
    });
    return unsub;
  }, []);

  return rates;
}

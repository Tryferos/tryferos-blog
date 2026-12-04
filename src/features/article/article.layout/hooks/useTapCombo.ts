import { useEffect, useRef, useState } from 'react';

import type { MembraneTap } from '../lib/membrane';
import { tapComboWindowMilliseconds } from '../data/illustration-membrane.config';

export type TapCombo = MembraneTap & { id: number; count: number };

export function useTapCombo() {
  const [combo, setCombo] = useState<TapCombo>();
  const current = useRef<TapCombo | undefined>(undefined);
  const nextId = useRef(0);
  const endTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(
    () => () => {
      clearTimeout(endTimer.current);
    },
    [],
  );

  const registerTap = (tap: MembraneTap) => {
    const ongoing = current.current;
    const next = ongoing
      ? { ...tap, id: ongoing.id, count: ongoing.count + 1 }
      : { ...tap, id: nextId.current++, count: 1 };
    current.current = next;
    setCombo(next);
    clearTimeout(endTimer.current);
    endTimer.current = setTimeout(() => {
      current.current = undefined;
      setCombo(undefined);
    }, tapComboWindowMilliseconds);
  };

  return { combo, registerTap };
}

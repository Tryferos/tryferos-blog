import { useEffect, useRef, useState } from 'react';

import type { MembraneTap } from '../lib/membrane';
import { createTapBurst, type TapBurst } from '../lib/tap-burst';
import {
  tapComboBubbleHalfHeight,
  tapComboCursorGap,
  tapComboFirstShownCount,
  tapComboWindowMilliseconds,
} from '@/data/illustration-membrane.config';

export type TapCombo = MembraneTap & { id: number; count: number };

export function useTapCombo() {
  const [combo, setCombo] = useState<TapCombo>();
  const [bursts, setBursts] = useState<TapBurst[]>([]);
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
    const isShown = next.count >= tapComboFirstShownCount;
    if (isShown) {
      const bubbleCenter = {
        pageX: tap.pageX,
        pageY: tap.pageY - tapComboCursorGap - tapComboBubbleHalfHeight,
      };
      const burst = createTapBurst(bubbleCenter);
      setBursts(all => [...all, burst]);
    }
    clearTimeout(endTimer.current);
    endTimer.current = setTimeout(() => {
      current.current = undefined;
      setCombo(undefined);
    }, tapComboWindowMilliseconds);
  };

  const removeBurst = (id: number) => {
    setBursts(all => all.filter(burst => burst.id !== id));
  };

  return { combo, bursts, registerTap, removeBurst };
}

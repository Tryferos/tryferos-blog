import { useRef, useState } from 'react';

import type { MembraneTap } from '../lib/membrane';
import { tapComboWindowMilliseconds } from '@/data/illustration-membrane.config';

export type ComboFloater = MembraneTap & { id: number; count: number };

export function useTapCombo() {
  const [floaters, setFloaters] = useState<ComboFloater[]>([]);
  const combo = useRef({ count: 0, lastTapAt: 0, nextId: 0 });

  const registerTap = (tap: MembraneTap) => {
    const now = performance.now();
    const isStreaking =
      now - combo.current.lastTapAt <= tapComboWindowMilliseconds;
    combo.current.count = isStreaking ? combo.current.count + 1 : 1;
    combo.current.lastTapAt = now;
    const floater = {
      ...tap,
      id: combo.current.nextId++,
      count: combo.current.count,
    };
    setFloaters(current => [...current, floater]);
  };

  const removeFloater = (id: number) => {
    setFloaters(current => current.filter(floater => floater.id !== id));
  };

  return { floaters, registerTap, removeFloater };
}

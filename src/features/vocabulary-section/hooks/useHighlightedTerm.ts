import { type RefObject, useEffect, useState } from 'react';

import { activatePlatesIn } from '@/lib/activate-plates';
import { isQuietReturn } from '@/lib/quiet-term-return';

import type { HighlightTarget } from '../types/term-highlight.types';

export function useHighlightedTerm(
  containerRef: RefObject<HTMLDivElement | null>,
) {
  const [highlight, setHighlight] = useState<HighlightTarget | null>(null);

  useEffect(() => {
    const sync = () => {
      const container = containerRef.current;
      const entry = window.navigation.currentEntry;
      if (!container || entry === null) {
        setHighlight(null);
        return;
      }

      const targetId = new URL(entry.url ?? 'about:blank').hash.slice(1);
      const hasTarget = targetId !== '';
      if (!hasTarget) {
        setHighlight(null);
        return;
      }

      const anchor = document.getElementById(targetId);
      const section = anchor?.closest('section');
      if (section && container.contains(section)) activatePlatesIn(section);

      const isQuiet = isQuietReturn(entry);
      if (isQuiet) {
        setHighlight(null);
        return;
      }

      const item = anchor?.closest('[data-scroll-anchor]') ?? null;
      const isInsideList = item !== null && container.contains(item);
      setHighlight(isInsideList ? { key: entry.key, element: item } : null);
    };

    const scheduleSync = () => {
      queueMicrotask(sync);
    };

    scheduleSync();
    window.navigation.addEventListener('currententrychange', scheduleSync);
    return () => {
      window.navigation.removeEventListener('currententrychange', scheduleSync);
    };
  }, [containerRef]);

  return highlight;
}

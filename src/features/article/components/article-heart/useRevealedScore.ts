import { useEffect, useRef, useState } from 'react';

import { heartScoreVisibleMilliseconds } from '@/data/motion.tokens';

export function useRevealedScore() {
  const [isShown, setIsShown] = useState(false);
  const timer = useRef<number>(undefined);

  useEffect(
    () => () => {
      window.clearTimeout(timer.current);
    },
    [],
  );

  function reveal() {
    setIsShown(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setIsShown(false);
    }, heartScoreVisibleMilliseconds);
  }

  return [isShown, reveal] as const;
}

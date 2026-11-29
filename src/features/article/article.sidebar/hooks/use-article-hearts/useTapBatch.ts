import { useEffect, useEffectEvent, useRef, useState } from 'react';

import { heartFlushDelayMilliseconds } from '@/data/motion.tokens';

export function useTapBatch(onFlush: (taps: number) => void) {
  const [pendingTaps, setPendingTaps] = useState(0);
  const pending = useRef(0);
  const timer = useRef<number>(undefined);

  function flush() {
    window.clearTimeout(timer.current);
    const taps = pending.current;
    const hasNothingToSend = taps === 0;
    if (hasNothingToSend) return;
    pending.current = 0;
    setPendingTaps(0);
    onFlush(taps);
  }

  const flushOnLeave = useEffectEvent(flush);

  useEffect(() => {
    const flushWhenHidden = () => {
      const isHidden = document.visibilityState === 'hidden';
      if (isHidden) flushOnLeave();
    };
    document.addEventListener('visibilitychange', flushWhenHidden);
    return () => {
      document.removeEventListener('visibilitychange', flushWhenHidden);
      flushOnLeave();
    };
  }, []);

  function add() {
    pending.current += 1;
    setPendingTaps(pending.current);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(flush, heartFlushDelayMilliseconds);
  }

  return { pendingTaps, add };
}

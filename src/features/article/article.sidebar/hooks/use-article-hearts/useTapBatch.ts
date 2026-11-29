import { useRef, useState } from 'react';

import { heartFlushDelayMilliseconds } from '@/data/motion.tokens';
import { useDebouncedCallback } from '@/hooks/useDebouncedCallback';
import { useOnPageLeave } from '@/hooks/useOnPageLeave';

export function useTapBatch(onFlush: (taps: number) => void) {
  const [pendingTaps, setPendingTaps] = useState(0);
  const pending = useRef(0);

  const send = useDebouncedCallback((taps: number) => {
    pending.current = 0;
    setPendingTaps(0);
    onFlush(taps);
  }, heartFlushDelayMilliseconds);

  useOnPageLeave(send.flush);

  function add() {
    pending.current += 1;
    setPendingTaps(pending.current);
    send.run(pending.current);
  }

  return { pendingTaps, add };
}

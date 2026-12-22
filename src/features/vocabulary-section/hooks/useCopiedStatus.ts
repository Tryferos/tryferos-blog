import { useEffect, useRef, useState } from 'react';

import { copiedConfirmationMilliseconds } from '@/data/motion.tokens';

export function useCopiedStatus() {
  const timersRef = useRef(new Map<HTMLElement, number>());
  const [liveStatus, setLiveStatus] = useState('');

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      for (const timer of timers.values()) window.clearTimeout(timer);
      timers.clear();
    };
  }, []);

  const markCopied = (button: HTMLElement) => {
    const timers = timersRef.current;
    const previousTimer = timers.get(button);
    if (previousTimer !== undefined) window.clearTimeout(previousTimer);
    button.setAttribute('data-copied', '');
    setLiveStatus('Copied');
    const timer = window.setTimeout(() => {
      button.removeAttribute('data-copied');
      timers.delete(button);
      const hasActiveCopies = timers.size > 0;
      if (!hasActiveCopies) setLiveStatus('');
    }, copiedConfirmationMilliseconds);
    timers.set(button, timer);
  };

  return { liveStatus, markCopied };
}

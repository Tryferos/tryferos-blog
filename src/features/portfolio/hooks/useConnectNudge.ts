import { useEffect, useState } from 'react';

import {
  connectBubbleDelayMilliseconds,
  connectBubbleVisibleMilliseconds,
} from '@/data/motion.tokens';

export function useConnectNudge() {
  const [isShown, setIsShown] = useState(false);

  useEffect(() => {
    let hide: number | undefined;
    const show = window.setTimeout(() => {
      setIsShown(true);
      hide = window.setTimeout(() => {
        setIsShown(false);
      }, connectBubbleVisibleMilliseconds);
    }, connectBubbleDelayMilliseconds);
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
    };
  }, []);

  return isShown;
}

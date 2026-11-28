import { useEffect, useEffectEvent, useState } from 'react';

import {
  heartNudgeDelayMilliseconds,
  heartNudgeVisibleMilliseconds,
} from '@/data/motion.tokens';

export function useHeartNudge(isUntouched: boolean, wave: () => void) {
  const [isNudging, setIsNudging] = useState(false);
  const startNudge = useEffectEvent(() => {
    setIsNudging(true);
    wave();
  });

  useEffect(() => {
    let show: number | undefined;
    let hide: number | undefined;
    if (isUntouched) {
      show = window.setTimeout(() => {
        startNudge();
        hide = window.setTimeout(() => {
          setIsNudging(false);
        }, heartNudgeVisibleMilliseconds);
      }, heartNudgeDelayMilliseconds);
    }
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
    };
  }, [isUntouched]);

  return isNudging && isUntouched;
}

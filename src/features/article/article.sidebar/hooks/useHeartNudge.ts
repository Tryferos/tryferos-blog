import { useEffect, useState } from 'react';

import {
  heartNudgeDelayMilliseconds,
  heartNudgeVisibleMilliseconds,
} from '@/data/motion.tokens';

export function useHeartNudge(isUntouched: boolean) {
  const [isNudging, setIsNudging] = useState(false);

  useEffect(() => {
    let show: number | undefined;
    let hide: number | undefined;
    if (isUntouched) {
      show = window.setTimeout(() => {
        setIsNudging(true);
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

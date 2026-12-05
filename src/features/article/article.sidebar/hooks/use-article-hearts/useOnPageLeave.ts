import { useEffect, useEffectEvent } from 'react';

const hiddenState: DocumentVisibilityState = 'hidden';

export function useOnPageLeave(callback: () => void) {
  const onLeave = useEffectEvent(callback);

  useEffect(() => {
    const leaveWhenHidden = () => {
      const isHidden = document.visibilityState === hiddenState;
      if (isHidden) onLeave();
    };
    document.addEventListener('visibilitychange', leaveWhenHidden);
    return () => {
      document.removeEventListener('visibilitychange', leaveWhenHidden);
      onLeave();
    };
  }, []);
}

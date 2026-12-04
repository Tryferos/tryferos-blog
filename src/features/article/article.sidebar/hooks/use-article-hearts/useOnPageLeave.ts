import { useEffect, useEffectEvent } from 'react';

export function useOnPageLeave(callback: () => void) {
  const onLeave = useEffectEvent(callback);

  useEffect(() => {
    const leaveWhenHidden = () => {
      const isHidden = document.visibilityState === 'hidden';
      if (isHidden) onLeave();
    };
    document.addEventListener('visibilitychange', leaveWhenHidden);
    return () => {
      document.removeEventListener('visibilitychange', leaveWhenHidden);
      onLeave();
    };
  }, []);
}

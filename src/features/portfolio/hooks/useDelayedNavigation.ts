import { useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';
import type { MouseEvent } from 'react';

import { mascotPhaseMilliseconds } from '../data/project-mascot.motion';

export function useDelayedNavigation() {
  const router = useRouter();
  const timer = useRef<number | undefined>(undefined);

  useEffect(
    () => () => {
      window.clearTimeout(timer.current);
    },
    [],
  );

  return (event: MouseEvent<HTMLAnchorElement>) => {
    const hasModifier =
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    const isPlainClick = event.button === 0 && !hasModifier;
    if (!isPlainClick) return;
    event.preventDefault();
    const { href, origin } = event.currentTarget;
    const isExternal = origin !== window.location.origin;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      if (isExternal) window.open(href, '_blank', 'noreferrer');
      else router.push(href);
    }, mascotPhaseMilliseconds.navigateDelay);
  };
}

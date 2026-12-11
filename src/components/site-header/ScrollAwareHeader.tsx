'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

import { headerToggleScrollPixels } from '@/data/motion.tokens';

type Props = { children: ReactNode };

export function ScrollAwareHeader({ children }: Props) {
  const headerRef = useRef<HTMLElement>(null);
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    let directionStartY = window.scrollY;

    function onScroll() {
      const maxScrollY =
        document.documentElement.scrollHeight - window.innerHeight;
      const scrollY = Math.min(Math.max(window.scrollY, 0), maxScrollY);
      const headerHeight = headerRef.current?.offsetHeight ?? 0;
      const travelled = scrollY - directionStartY;
      const isWithinHeader = scrollY <= headerHeight;
      const hasScrolledDown = travelled > headerToggleScrollPixels;
      const hasScrolledUp = travelled < -headerToggleScrollPixels;

      if (isWithinHeader || hasScrolledUp) setIsHidden(false);
      else if (hasScrolledDown) setIsHidden(true);
      else return;
      directionStartY = scrollY;
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      data-site-header=""
      data-hidden={isHidden || undefined}
      className="sticky top-0 z-40 bg-background transition-transform duration-300 ease-out data-hidden:not-focus-within:-translate-y-full motion-reduce:transition-none"
    >
      {children}
    </header>
  );
}

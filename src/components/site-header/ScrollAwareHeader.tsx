'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

import { cn } from 'cn';

type Props = { children: ReactNode };

export function ScrollAwareHeader({ children }: Props) {
  const headerRef = useRef<HTMLElement>(null);
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    function onScroll() {
      const scrollY = window.scrollY;
      const headerHeight = headerRef.current?.offsetHeight ?? 0;
      const isPastHeader = scrollY > headerHeight;
      const isScrollingDown = scrollY > lastScrollY;
      setIsHidden(isPastHeader && isScrollingDown);
      lastScrollY = scrollY;
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className={cn(
        'sticky top-0 z-40 bg-background transition-transform duration-300 ease-out focus-within:translate-y-0 motion-reduce:transition-none',
        isHidden && '-translate-y-full',
      )}
    >
      {children}
    </header>
  );
}

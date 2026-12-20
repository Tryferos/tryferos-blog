import { type RefObject, useEffect } from 'react';

import { activatePlatesIn } from '@/lib/activate-plates';

const platePreloadMargin = '800px 0px';

export function useDeferredPlates(
  containerRef: RefObject<HTMLDivElement | null>,
) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;
    const deferredSections = container.querySelectorAll(
      '[data-deferred-plates]',
    );
    const hasDeferred = deferredSections.length > 0;
    if (!hasDeferred) return undefined;

    const observer = new IntersectionObserver(
      entries => {
        for (const item of entries) {
          if (!item.isIntersecting) continue;
          activatePlatesIn(item.target);
          observer.unobserve(item.target);
        }
      },
      { rootMargin: platePreloadMargin },
    );

    for (const section of deferredSections) observer.observe(section);
    const activateAll = () => {
      activatePlatesIn(container);
      observer.disconnect();
    };
    window.addEventListener('beforeprint', activateAll);
    return () => {
      observer.disconnect();
      window.removeEventListener('beforeprint', activateAll);
    };
  }, [containerRef]);
}

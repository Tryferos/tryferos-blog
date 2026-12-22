'use client';

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';

import { headerToggleScrollPixels, sceneMotion } from '@/data/motion.tokens';
import { useStateMachine } from '@/hooks/useStateMachine';
import type { StateMachine, Transitions } from '@/types/state-machine.types';

const headerStates = { shown: 'shown', hidden: 'hidden' } as const;
const headerEvents = {
  scrolledDown: 'scrolledDown',
  scrolledUp: 'scrolledUp',
  reachedTop: 'reachedTop',
} as const;

type HeaderState = (typeof headerStates)[keyof typeof headerStates];
type HeaderEvent = (typeof headerEvents)[keyof typeof headerEvents];

const transitions: Transitions<HeaderState, HeaderEvent> = {
  shown: { [headerEvents.scrolledDown]: headerStates.hidden },
  hidden: {
    [headerEvents.scrolledUp]: headerStates.shown,
    [headerEvents.reachedTop]: headerStates.shown,
  },
};

const headerMachine = {
  initial: headerStates.shown,
  transitions,
} satisfies StateMachine<HeaderState, HeaderEvent>;

const keyStyle: CSSProperties & Record<'--key-travel', string> = {
  '--key-travel': `${String(sceneMotion.press.travelPixels)}px`,
};

type Props = { children: ReactNode };

export function ScrollAwareHeader({ children }: Props) {
  const headerRef = useRef<HTMLElement>(null);
  const { state, send } = useStateMachine(headerMachine);
  const isHidden = state === headerStates.hidden;

  useEffect(() => {
    let directionStartY = window.scrollY;
    let lastScrollHeight = document.documentElement.scrollHeight;

    function onScroll() {
      const { scrollHeight } = document.documentElement;
      const hasLayoutShifted = scrollHeight !== lastScrollHeight;
      lastScrollHeight = scrollHeight;

      const maxScrollY = Math.max(scrollHeight - window.innerHeight, 0);
      const scrollY = Math.min(Math.max(window.scrollY, 0), maxScrollY);
      const headerHeight = headerRef.current?.offsetHeight ?? 0;
      const isWithinHeader = scrollY <= headerHeight;

      if (isWithinHeader) {
        send(headerEvents.reachedTop);
        directionStartY = scrollY;
        return;
      }

      if (hasLayoutShifted) {
        directionStartY = scrollY;
        return;
      }

      const travelled = scrollY - directionStartY;
      const hasScrolledDown = travelled > headerToggleScrollPixels;
      const hasScrolledUp = travelled < -headerToggleScrollPixels;

      if (hasScrolledUp) send(headerEvents.scrolledUp);
      else if (hasScrolledDown) send(headerEvents.scrolledDown);
      else return;
      directionStartY = scrollY;
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, [send]);

  return (
    <header
      ref={headerRef}
      data-site-header=""
      data-hidden={isHidden || undefined}
      style={keyStyle}
      className="sticky top-0 z-40 tactile-bar transition-transform duration-300 ease-out data-hidden:not-focus-within:-translate-y-5/4 motion-reduce:transition-none"
    >
      {children}
    </header>
  );
}

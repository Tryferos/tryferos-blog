'use client';

import {
  type MouseEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import { toast } from 'sonner';

import { Column } from '@/components/shared/Column';
import { analyticsEvents, copySources } from '@/data/analytics.events';
import { copiedConfirmationMilliseconds } from '@/data/motion.tokens';
import { activatePlatesIn } from '@/lib/activate-plates';
import { track } from '@/lib/analytics';
import { playSound } from '@/lib/sounds';

import { useHighlightedTerm } from '../../hooks/useHighlightedTerm';

const platePreloadMargin = '800px 0px';

type Props = { children: ReactNode };

export function TermListController({ children }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const timersRef = useRef(new Map<HTMLElement, number>());
  const [liveStatus, setLiveStatus] = useState('');
  const highlight = useHighlightedTerm(containerRef);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      for (const timer of timers.values()) window.clearTimeout(timer);
      timers.clear();
    };
  }, []);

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
  }, []);

  const handleClick = (event: MouseEvent<HTMLDivElement>) => {
    const button = findCopyButton(event.target);
    const value = button?.dataset.copyTerm;
    if (!button || value === undefined) return;

    navigator.clipboard
      .writeText(value)
      .then(() => {
        markCopied(button, timersRef.current, setLiveStatus);
        playSound('copied');
        track(analyticsEvents.contentCopied, { source: copySources.termName });
      })
      .catch(() => toast.error('Couldn’t copy to the clipboard'));
  };

  return (
    <Column
      ref={containerRef}
      gap="2xl"
      className="min-w-0 flex-1"
      onClick={handleClick}
    >
      {children}
      <span aria-live="polite" className="sr-only">
        {liveStatus}
      </span>
      {highlight !== null &&
        createPortal(
          <div
            key={highlight.key}
            aria-hidden
            className="term-highlight-flash pointer-events-none absolute -inset-3 rounded-2xl ring-1 ring-plate-red/60"
          />,
          highlight.element,
        )}
    </Column>
  );
}

function findCopyButton(target: EventTarget | null) {
  const isElement = target instanceof Element;
  if (!isElement) return null;
  return target.closest<HTMLElement>('button[data-copy-term]');
}

function markCopied(
  button: HTMLElement,
  timers: Map<HTMLElement, number>,
  setLiveStatus: (status: string) => void,
) {
  const previousTimer = timers.get(button);
  if (previousTimer !== undefined) window.clearTimeout(previousTimer);
  button.setAttribute('data-copied', '');
  setLiveStatus('Copied');
  const timer = window.setTimeout(() => {
    button.removeAttribute('data-copied');
    timers.delete(button);
    const hasActiveCopies = timers.size > 0;
    if (!hasActiveCopies) setLiveStatus('');
  }, copiedConfirmationMilliseconds);
  timers.set(button, timer);
}

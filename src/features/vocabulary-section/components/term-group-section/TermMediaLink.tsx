'use client';

import NextLink from 'next/link';
import type { ReactNode } from 'react';

import { analyticsEvents, termOpenTriggers } from '@/data/analytics.events';
import { track } from '@/lib/analytics';
import type { TrackedTerm } from '@/types/analytics.types';

type Props = {
  href: string;
  trackedTerm: TrackedTerm;
  children: ReactNode;
};

export function TermMediaLink({ href, trackedTerm, children }: Props) {
  return (
    <NextLink
      href={href}
      tabIndex={-1}
      aria-hidden
      prefetch
      onClick={() => {
        track(analyticsEvents.termOpened, {
          ...trackedTerm,
          trigger: termOpenTriggers.media,
        });
      }}
      className="block rounded-lg transition-opacity hover:opacity-85"
    >
      {children}
    </NextLink>
  );
}

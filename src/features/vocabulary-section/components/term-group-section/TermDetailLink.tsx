'use client';

import type { ComponentProps } from 'react';

import { Link } from '@/components/shared/Link';
import { analyticsEvents } from '@/data/analytics.events';
import { track } from '@/lib/analytics';
import type { TermOpenTrigger, TrackedTerm } from '@/types/analytics.types';

type Props = ComponentProps<typeof Link> & {
  trackedTerm: TrackedTerm;
  trigger: TermOpenTrigger;
};

export function TermDetailLink({ trackedTerm, trigger, ...props }: Props) {
  return (
    <Link
      {...props}
      onClick={() => {
        track(analyticsEvents.termOpened, { ...trackedTerm, trigger });
      }}
    />
  );
}

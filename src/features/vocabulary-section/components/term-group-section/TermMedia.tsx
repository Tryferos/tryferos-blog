'use client';

import NextLink from 'next/link';

import { HoverReplayScene } from '@/components/reward-scene/HoverReplayScene';
import { TermPlate } from '@/components/shared/TermPlate';
import { analyticsEvents, termOpenTriggers } from '@/data/analytics.events';
import { track } from '@/lib/analytics';
import type { TrackedTerm } from '@/types/analytics.types';
import type { RewardScene } from '@/types/vocabulary.types';

type Props = {
  scene?: RewardScene;
  plateHref: string;
  detailHref?: string;
  trackedTerm: TrackedTerm;
};

export function TermMedia({
  scene,
  plateHref,
  detailHref,
  trackedTerm,
}: Props) {
  if (detailHref === undefined)
    return <TermVisual scene={scene} plateHref={plateHref} />;
  return (
    <NextLink
      href={detailHref}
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
      <TermVisual scene={scene} plateHref={plateHref} />
    </NextLink>
  );
}

type TermVisualProps = { scene?: RewardScene; plateHref: string };

function TermVisual({ scene, plateHref }: TermVisualProps) {
  if (scene !== undefined) return <HoverReplayScene scene={scene} />;
  return <TermPlate href={plateHref} />;
}

import { lazy, Suspense } from 'react';

import type { TrackedTerm } from '@/types/analytics.types';
import type { RewardScene } from '@/types/vocabulary.types';

import { TermMediaLink } from './TermMediaLink';

const HoverReplayScene = lazy(() =>
  import('@/components/reward-scene/HoverReplayScene').then(module => ({
    default: module.HoverReplayScene,
  })),
);

type Props = {
  scene?: RewardScene;
  plateHref: string;
  detailHref?: string;
  trackedTerm: TrackedTerm;
  isDeferred?: boolean;
};

export function TermMedia({
  scene,
  plateHref,
  detailHref,
  trackedTerm,
  isDeferred = false,
}: Props) {
  if (detailHref === undefined) {
    return (
      <TermVisual scene={scene} plateHref={plateHref} isDeferred={isDeferred} />
    );
  }
  return (
    <TermMediaLink href={detailHref} trackedTerm={trackedTerm}>
      <TermVisual scene={scene} plateHref={plateHref} isDeferred={isDeferred} />
    </TermMediaLink>
  );
}

type TermVisualProps = {
  scene?: RewardScene;
  plateHref: string;
  isDeferred: boolean;
};

function TermVisual({ scene, plateHref, isDeferred }: TermVisualProps) {
  if (scene !== undefined) {
    return (
      <Suspense
        fallback={
          <div className="relative aspect-5/3 w-full overflow-hidden rounded-lg bg-plate-paper" />
        }
      >
        <HoverReplayScene scene={scene} />
      </Suspense>
    );
  }
  return (
    <div className="relative aspect-5/3 w-full overflow-hidden rounded-lg bg-plate-paper">
      <svg
        viewBox="0 0 120 72"
        aria-hidden
        className="absolute inset-0 size-full font-sans"
      >
        {isDeferred ? (
          <use data-plate-href={plateHref} />
        ) : (
          <use href={plateHref} />
        )}
      </svg>
    </div>
  );
}

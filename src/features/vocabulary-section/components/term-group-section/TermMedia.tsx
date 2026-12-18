import NextLink from 'next/link';

import { HoverReplayScene } from '@/components/reward-scene/HoverReplayScene';
import { TermPlate } from '@/components/shared/TermPlate';
import type { RewardScene } from '@/types/vocabulary.types';

type Props = { scene?: RewardScene; plateHref: string; exampleHref?: string };

export function TermMedia({ scene, plateHref, exampleHref }: Props) {
  if (exampleHref === undefined)
    return <TermVisual scene={scene} plateHref={plateHref} />;
  return (
    <NextLink
      href={exampleHref}
      tabIndex={-1}
      aria-hidden
      prefetch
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

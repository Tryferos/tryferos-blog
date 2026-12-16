import NextLink from 'next/link';

import { HoverReplayScene } from '@/components/reward-scene/HoverReplayScene';
import { TermPlate } from '@/components/shared/TermPlate';
import type { Term } from '@/types/vocabulary.types';

type Props = { term: Term; plateHref: string; exampleHref?: string };

export function TermMedia({ term, plateHref, exampleHref }: Props) {
  if (exampleHref === undefined)
    return <TermVisual term={term} plateHref={plateHref} />;
  return (
    <NextLink
      href={exampleHref}
      tabIndex={-1}
      aria-hidden
      prefetch
      className="block rounded-lg transition-opacity hover:opacity-85"
    >
      <TermVisual term={term} plateHref={plateHref} />
    </NextLink>
  );
}

type TermVisualProps = { term: Term; plateHref: string };

function TermVisual({ term, plateHref }: TermVisualProps) {
  if (term.breakdown) return <HoverReplayScene scene={term.breakdown.scene} />;
  return <TermPlate href={plateHref} />;
}

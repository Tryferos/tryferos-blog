import { ViewTransition } from 'react';

import * as vocabularySectionModel from '@/models/vocabulary-section.model';
import type {
  VocabularySection,
  VocabularySectionSlug,
} from '@/types/vocabulary.types';

import { DesignIllustration } from './DesignIllustration';
import { DrawingIllustration } from './DrawingIllustration';
import { GameIllustration } from './GameIllustration';

const illustrations = {
  design: DesignIllustration,
  game: GameIllustration,
  illustration: DrawingIllustration,
} satisfies Record<VocabularySectionSlug, typeof DesignIllustration>;

type Props = { section: VocabularySection; isAnimated: boolean };

export function SectionIllustration({ section, isAnimated }: Props) {
  const Illustration = illustrations[section.slug];
  return (
    <ViewTransition
      name={vocabularySectionModel.illustrationTransitionName(section)}
      share="morph"
      default="none"
    >
      <div className="plate-grain relative aspect-3/2 w-full overflow-hidden rounded-lg bg-plate-paper">
        <Illustration isAnimated={isAnimated} />
      </div>
    </ViewTransition>
  );
}

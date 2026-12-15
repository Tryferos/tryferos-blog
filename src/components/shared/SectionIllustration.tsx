import Image from 'next/image';
import { blueprintImages } from '@/data/blueprint.images';
import { cn } from 'cn';
import { ViewTransition } from 'react';

import * as vocabularySectionModel from '@/models/vocabulary-section.model';
import type { VocabularySection } from '@/types/vocabulary.types';

type Props = { section: VocabularySection; isAnimated: boolean };

export function SectionIllustration({ section, isAnimated }: Props) {
  return (
    <ViewTransition
      name={vocabularySectionModel.illustrationTransitionName(section)}
      share="morph"
      default="none"
    >
      <Image
        src={blueprintImages[section.slug]}
        alt=""
        className={cn('h-auto w-full rounded-lg', isAnimated && 'reveal')}
      />
    </ViewTransition>
  );
}

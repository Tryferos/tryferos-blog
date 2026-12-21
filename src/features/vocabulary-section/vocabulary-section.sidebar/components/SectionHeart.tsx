'use client';

import { PageHeart } from '@/components/page-heart/PageHeart.shared';
import { analyticsEvents } from '@/data/analytics.events';
import { track } from '@/lib/analytics';
import * as vocabularySectionModel from '@/models/vocabulary-section.model';
import type { VocabularySection } from '@/types/vocabulary.types';

type Props = { section: VocabularySection };

export function SectionHeart({ section }: Props) {
  return (
    <div className="max-lg:hidden">
      <PageHeart
        slug={vocabularySectionModel.href(section)}
        title={section.title}
        onTap={tapCount => {
          track(analyticsEvents.vocabularyHeartTapped, {
            section_slug: section.slug,
            tap_count: tapCount,
          });
        }}
        onFill={() => {
          track(analyticsEvents.vocabularyHeartFilled, {
            section_slug: section.slug,
          });
        }}
      />
    </div>
  );
}

'use client';

import type { VocabularySectionSlug } from '@/types/vocabulary.types';

import type { SerializedTermGroup } from '../../types/serialized-term.types';
import { TermGroupSection } from './TermGroupSection';
import { TermListController } from './TermListController';

type Props = {
  sectionSlug: VocabularySectionSlug;
  groups: SerializedTermGroup[];
};

export function TermGroupList({ sectionSlug, groups }: Props) {
  return (
    <TermListController>
      {groups.map((group, position) => (
        <TermGroupSection
          key={group.slug}
          sectionSlug={sectionSlug}
          group={group}
          position={position}
        />
      ))}
    </TermListController>
  );
}

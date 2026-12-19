import { Column } from '@/components/shared/Column';
import type { TermGroup, VocabularySection } from '@/types/vocabulary.types';

import { TermGroupSection } from './TermGroupSection';

type Props = { section: VocabularySection; groups: TermGroup[] };

export function TermGroupList({ section, groups }: Props) {
  return (
    <Column gap="2xl" className="min-w-0 flex-1">
      {groups.map((group, position) => (
        <TermGroupSection
          key={group.slug}
          section={section}
          group={group}
          position={position}
        />
      ))}
    </Column>
  );
}

import { sectionTermGroups } from '@/data/vocabulary/section.term-groups';
import { vocabularySections } from '@/data/vocabulary/vocabulary.sections';
import * as termModel from '@/models/term.model';
import type { VocabularySection } from '@/types/vocabulary.types';

import { TermSearch } from './TermSearch';

type Props = { section?: VocabularySection };

export function VocabularySearch({ section }: Props) {
  const groups = vocabularySections.flatMap(candidate =>
    termModel.searchGroups(candidate, sectionTermGroups[candidate.slug]),
  );
  const scope =
    section === undefined
      ? undefined
      : {
          title: section.title,
          groups: termModel.searchGroups(
            section,
            sectionTermGroups[section.slug],
          ),
        };
  return <TermSearch groups={groups} scope={scope} />;
}

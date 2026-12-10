import { sectionTermGroups } from '@/data/vocabulary/section.term-groups';
import { vocabularySections } from '@/data/vocabulary/vocabulary.sections';
import * as termModel from '@/models/term.model';

import { TermSearch } from './TermSearch';

export function VocabularySearch() {
  const groups = vocabularySections.flatMap(section =>
    sectionTermGroups[section.slug].map(group =>
      termModel.searchGroup(section, group),
    ),
  );
  return <TermSearch groups={groups} />;
}

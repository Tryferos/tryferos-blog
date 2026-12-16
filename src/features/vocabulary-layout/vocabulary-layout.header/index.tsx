import { SiteHeader } from '@/components/site-header/SiteHeader.shared';
import { TermSearch } from '@/components/site-header/TermSearch';
import { vocabularyHref } from '@/data/vocabulary.config';
import { sectionTermGroups } from '@/data/vocabulary/section.term-groups';
import { vocabularySections } from '@/data/vocabulary/vocabulary.sections';
import * as termModel from '@/models/term.model';

export function VocabularyLayoutHeader() {
  const sections = vocabularySections.map(section => ({
    slug: section.slug,
    title: section.title,
    groups: termModel.searchGroups(section, sectionTermGroups[section.slug]),
  }));
  return (
    <SiteHeader
      homeHref={vocabularyHref}
      search={<TermSearch sections={sections} />}
    />
  );
}

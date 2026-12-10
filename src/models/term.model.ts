import * as vocabularySectionModel from '@/models/vocabulary-section.model';
import type { SearchGroupOf } from '@/types/search.types';
import type {
  Term,
  TermGroup,
  TermLink,
  VocabularySection,
} from '@/types/vocabulary.types';

export function id(group: TermGroup, term: Term) {
  const termSlug = term.name
    .toLowerCase()
    .replaceAll(/[^a-z0-9]+/g, '-')
    .replaceAll(/^-|-$/g, '');
  return `${group.slug}-${termSlug}`;
}

export function groupTermIds(group: TermGroup) {
  return group.terms.map(term => id(group, term));
}

function link(
  section: VocabularySection,
  group: TermGroup,
  term: Term,
): TermLink {
  const termId = id(group, term);
  return {
    href: `${vocabularySectionModel.href(section)}#${termId}`,
    plateId: termId,
    name: term.name,
    meaning: term.meaning,
    prompt: term.prompt,
  };
}

export function searchGroup(
  section: VocabularySection,
  group: TermGroup,
): SearchGroupOf<TermLink> {
  return {
    title: group.title,
    links: group.terms.map(term => link(section, group, term)),
  };
}

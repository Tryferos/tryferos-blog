import * as vocabularySectionModel from '@/models/vocabulary-section.model';
import type { SearchGroupOf } from '@/types/search.types';
import type {
  Term,
  TermGroup,
  TermLink,
  TermMatch,
  VocabularySection,
} from '@/types/vocabulary.types';

export function id(group: TermGroup, term: Term) {
  const termSlug = term.name
    .toLowerCase()
    .replaceAll(/[^a-z0-9]+/g, '-')
    .replaceAll(/^-|-$/g, '');
  return `${group.slug}-${termSlug}`;
}

export function plateHref(
  section: VocabularySection,
  group: TermGroup,
  term: Term,
) {
  return `${vocabularySectionModel.platesSpriteHref(section)}#${id(group, term)}`;
}

function link(
  section: VocabularySection,
  group: TermGroup,
  term: Term,
): TermLink {
  const termId = id(group, term);
  return {
    href: `${vocabularySectionModel.href(section)}#${termId}`,
    plateHref: plateHref(section, group, term),
    scene: term.breakdown?.scene,
    name: term.name,
    meaning: term.meaning,
  };
}

function searchGroup(
  section: VocabularySection,
  group: TermGroup,
): SearchGroupOf<TermLink> {
  return {
    title: group.title,
    links: group.terms.map(term => link(section, group, term)),
  };
}

export function hasPage(term: Term) {
  return term.example !== undefined || term.breakdown !== undefined;
}

export function exampleHref(
  section: VocabularySection,
  group: TermGroup,
  term: Term,
) {
  return `${vocabularySectionModel.href(section)}/${id(group, term)}`;
}

export function find(groups: TermGroup[], termId: string) {
  for (const group of groups) {
    const term = group.terms.find(candidate => id(group, candidate) === termId);
    if (term) return { group, term } satisfies TermMatch;
  }
  return undefined;
}

export function exampleParams(groups: TermGroup[]) {
  return groups.flatMap(group =>
    group.terms
      .filter(term => term.example !== undefined)
      .map(term => ({ term: id(group, term) })),
  );
}

export function breakdownParams(groups: TermGroup[]) {
  return groups.flatMap(group =>
    group.terms
      .filter(term => term.breakdown !== undefined)
      .map(term => ({ term: id(group, term) })),
  );
}

export function searchGroups(section: VocabularySection, groups: TermGroup[]) {
  return groups.map(group => searchGroup(section, group));
}

export function count(groups: TermGroup[]) {
  return groups.reduce((total, group) => total + group.terms.length, 0);
}

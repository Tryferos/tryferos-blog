import { termBreakdowns } from '@/data/vocabulary/term.breakdowns';
import { termExamples } from '@/data/vocabulary/term.examples';
import * as vocabularySectionModel from '@/models/vocabulary-section.model';
import type { SearchGroupOf } from '@/types/search.types';
import type {
  Term,
  TermGroup,
  TermLink,
  TermMatch,
  UiStyleTab,
  VocabularySection,
} from '@/types/vocabulary.types';

export function id(group: TermGroup, term: Term) {
  return idIn(term, group.slug);
}

export function withIdsFrom(terms: Term[], groupSlug: string): Term[] {
  return terms.map(term => ({ ...term, id: idIn(term, groupSlug) }));
}

function idIn(term: Term, groupSlug: string) {
  if (term.id !== undefined) return term.id;
  const termSlug = term.name
    .toLowerCase()
    .replaceAll(/[^a-z0-9]+/g, '-')
    .replaceAll(/^-|-$/g, '');
  return `${groupSlug}-${termSlug}`;
}

export function plateHref(
  section: VocabularySection,
  group: TermGroup,
  term: Term,
) {
  return `${vocabularySectionModel.platesSpriteHref(section)}#${id(group, term)}`;
}

export function link(
  section: VocabularySection,
  group: TermGroup,
  term: Term,
): TermLink {
  const termId = id(group, term);
  return {
    href: `${vocabularySectionModel.href(section)}#${termId}`,
    plateHref: plateHref(section, group, term),
    scene: termBreakdowns[termId]?.scene,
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

export function example(group: TermGroup, term: Term) {
  return termExamples[id(group, term)];
}

export function exampleLabel(group: TermGroup, term: Term) {
  const termExample = example(group, term);
  if (termExample === undefined) return undefined;
  return (
    termExample.linkLabel ?? `${String(termExample.shots.length)} examples`
  );
}

export function breakdown(group: TermGroup, term: Term) {
  return termBreakdowns[id(group, term)];
}

function hasDetail(group: TermGroup, term: Term) {
  return (
    example(group, term) !== undefined || breakdown(group, term) !== undefined
  );
}

export function detailHref(
  section: VocabularySection,
  group: TermGroup,
  term: Term,
) {
  return `${vocabularySectionModel.href(section)}/${id(group, term)}`;
}

export function uiStyleTabs(
  section: VocabularySection,
  group: TermGroup,
): UiStyleTab[] {
  return group.terms.flatMap(term => {
    const shot = example(group, term)?.shots[0];
    const isUiStyleShot = shot !== undefined && 'uiStyle' in shot;
    if (!isUiStyleShot) return [];
    const termId = id(group, term);
    return [
      {
        id: termId,
        name: term.name,
        meaning: term.meaning,
        uiStyle: shot.uiStyle,
        href: detailHref(section, group, term),
        sectionHref: `${vocabularySectionModel.href(section)}#${termId}`,
      },
    ];
  });
}

export function find(groups: TermGroup[], termId: string) {
  for (const group of groups) {
    const term = group.terms.find(candidate => id(group, candidate) === termId);
    if (term) return { group, term } satisfies TermMatch;
  }
  return undefined;
}

export function detailParams(groups: TermGroup[]) {
  return groups.flatMap(group =>
    group.terms
      .filter(term => hasDetail(group, term))
      .map(term => ({ term: id(group, term) })),
  );
}

export function searchGroups(section: VocabularySection, groups: TermGroup[]) {
  return groups.map(group => searchGroup(section, group));
}

export function count(groups: TermGroup[]) {
  return groups.reduce((total, group) => total + group.terms.length, 0);
}

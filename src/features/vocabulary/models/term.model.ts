import type {
  MapGroup,
  Term,
  TermGroup,
  TermIndexEntry,
} from '../types/vocabulary.types';

export function id(group: TermGroup, term: Term) {
  const termSlug = term.name
    .toLowerCase()
    .replaceAll(/[^a-z0-9]+/g, '-')
    .replaceAll(/^-|-$/g, '');
  return `${group.slug}-${termSlug}`;
}

export function indexEntry(group: TermGroup, term: Term): TermIndexEntry {
  return {
    id: id(group, term),
    groupSlug: group.slug,
    searchText: [term.name, term.meaning, term.prompt].join(' ').toLowerCase(),
  };
}

export function mapGroup(group: TermGroup): MapGroup {
  return {
    slug: group.slug,
    shortTitle: group.shortTitle,
    termIds: group.terms.map(term => id(group, term)),
  };
}

export function isMatch(
  entry: TermIndexEntry,
  query: string,
  groupSlug: string | null,
) {
  const isInGroup = groupSlug === null || entry.groupSlug === groupSlug;
  return isInGroup && entry.searchText.includes(query.trim().toLowerCase());
}

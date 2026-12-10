import type {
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
    searchText: [term.name, term.meaning, term.prompt].join(' ').toLowerCase(),
  };
}

export function groupTermIds(group: TermGroup) {
  return group.terms.map(term => id(group, term));
}

export function isMatch(entry: TermIndexEntry, query: string) {
  return entry.searchText.includes(query.trim().toLowerCase());
}

import * as termModel from '@/models/term.model';
import type { Term, TermGroup } from '@/types/vocabulary.types';
import type { TermIndexEntry } from '../types/vocabulary.types';

export function entry(group: TermGroup, term: Term): TermIndexEntry {
  return {
    id: termModel.id(group, term),
    searchText: [term.name, term.meaning, term.prompt].join(' ').toLowerCase(),
  };
}

export function isMatch(indexEntry: TermIndexEntry, query: string) {
  return indexEntry.searchText.includes(query.trim().toLowerCase());
}

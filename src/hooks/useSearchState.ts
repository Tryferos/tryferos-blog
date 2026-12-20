import { type KeyboardEvent, useRef, useState } from 'react';

import {
  filterSearchGroups,
  indexSearchGroups,
  sliceSearchGroups,
} from '@/lib/search-filter';
import type {
  SearchGroupOf,
  SearchLink,
  SearchScope,
} from '@/types/search.types';

const keys = { backspace: 'Backspace' } as const;
const initialVisibleCount = 50;
const visibleCountStep = 50;

export function useSearchState<Link extends SearchLink>(
  open: boolean,
  groups: SearchGroupOf<Link>[],
  scope: SearchScope<Link> | undefined,
  getSearchText: (groupTitle: string, link: Link) => string,
) {
  const [search, setSearch] = useState('');
  const [isScoped, setIsScoped] = useState(true);
  const [wasOpen, setWasOpen] = useState(open);
  const [selectedHref, setSelectedHref] = useState('');
  const [visibleLimit, setVisibleLimit] = useState(initialVisibleCount);
  const inputRef = useRef<HTMLInputElement>(null);
  const activeScope = isScoped ? scope : undefined;
  const hasOpenChanged = open !== wasOpen;

  if (hasOpenChanged) {
    setWasOpen(open);
    if (open) {
      setSearch('');
      setIsScoped(true);
      setSelectedHref('');
      setVisibleLimit(initialVisibleCount);
    }
  }

  const indexed = indexSearchGroups(
    activeScope?.groups ?? groups,
    getSearchText,
  );
  const filtered = filterSearchGroups(indexed, search);
  const renderedGroups = sliceSearchGroups(filtered.groups, visibleLimit);
  const activeHref = filtered.entryByHref.has(selectedHref)
    ? selectedHref
    : filtered.firstHref;

  return {
    inputRef,
    search,
    activeScope,
    filtered,
    renderedGroups,
    activeHref,
    hasMore: filtered.totalCount > visibleLimit,
    setSelectedHref,
    updateSearch: (value: string) => {
      setSearch(value);
      setVisibleLimit(initialVisibleCount);
    },
    searchAll: () => {
      setIsScoped(false);
      setVisibleLimit(initialVisibleCount);
      inputRef.current?.focus();
    },
    clearSearch: () => {
      setSearch('');
      setVisibleLimit(initialVisibleCount);
      inputRef.current?.focus();
    },
    loadMore: () => {
      setVisibleLimit(current => current + visibleCountStep);
    },
    leaveScopeOnBackspace: (event: KeyboardEvent<HTMLInputElement>) => {
      const shouldLeave = event.key === keys.backspace && search.length === 0;
      if (!shouldLeave) return;
      setIsScoped(false);
      setVisibleLimit(initialVisibleCount);
    },
  };
}

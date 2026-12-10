'use client';

import { useState, type ReactNode } from 'react';

import { TermFilterContext } from '../../hooks/useTermFilter';
import * as termModel from '../../models/term.model';
import type { TermIndexEntry } from '../../types/vocabulary.types';

type Props = { entries: TermIndexEntry[]; children: ReactNode };

export function TermFilter({ entries, children }: Props) {
  const [query, setQuery] = useState('');
  const [groupSlug, setGroupSlug] = useState<string | null>(null);
  const visibleIds = new Set(
    entries
      .filter(entry => termModel.isMatch(entry, query, groupSlug))
      .map(entry => entry.id),
  );

  const toggleGroup = (slug: string) => {
    setGroupSlug(current => (current === slug ? null : slug));
  };

  return (
    <TermFilterContext
      value={{
        query,
        setQuery,
        groupSlug,
        toggleGroup,
        visibleIds,
        totalCount: entries.length,
      }}
    >
      {children}
    </TermFilterContext>
  );
}

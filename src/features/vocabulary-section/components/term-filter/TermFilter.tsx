'use client';

import { useState, type ReactNode } from 'react';

import { TermFilterContext } from '../../hooks/useTermFilter';
import * as termIndexModel from '../../models/term-index.model';
import type { TermIndexEntry } from '../../types/vocabulary.types';

type Props = { entries: TermIndexEntry[]; children: ReactNode };

export function TermFilter({ entries, children }: Props) {
  const [query, setQuery] = useState('');
  const visibleIds = new Set(
    entries
      .filter(entry => termIndexModel.isMatch(entry, query))
      .map(entry => entry.id),
  );

  return (
    <TermFilterContext
      value={{
        query,
        setQuery,
        visibleIds,
        totalCount: entries.length,
      }}
    >
      {children}
    </TermFilterContext>
  );
}

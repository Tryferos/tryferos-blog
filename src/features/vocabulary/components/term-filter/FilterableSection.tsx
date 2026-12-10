'use client';

import type { ReactNode } from 'react';

import { useTermFilter } from '../../hooks/useTermFilter';

type Props = { termIds: string[]; children: ReactNode };

export function FilterableSection({ termIds, children }: Props) {
  const { visibleIds } = useTermFilter();
  const hasVisibleTerms = termIds.some(id => visibleIds.has(id));
  return <div hidden={!hasVisibleTerms}>{children}</div>;
}

'use client';

import type { ReactNode } from 'react';

import { useTermFilter } from '../../hooks/useTermFilter';

type Props = { id: string; children: ReactNode };

export function FilterableTerm({ id, children }: Props) {
  const { visibleIds } = useTermFilter();
  return <li hidden={!visibleIds.has(id)}>{children}</li>;
}

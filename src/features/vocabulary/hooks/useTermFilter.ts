import { createContext, use } from 'react';

import type { TermFilterState } from '../types/term-filter.types';

export const TermFilterContext = createContext<TermFilterState | null>(null);

export function useTermFilter() {
  const state = use(TermFilterContext);
  if (state === null) {
    throw new Error('useTermFilter needs a TermFilter above it');
  }
  return state;
}

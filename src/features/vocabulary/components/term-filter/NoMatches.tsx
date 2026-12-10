'use client';

import { Empty } from '@/components/ui/Empty';
import { useTermFilter } from '../../hooks/useTermFilter';

export function NoMatches() {
  const { visibleIds } = useTermFilter();
  const hasMatches = visibleIds.size > 0;

  return (
    <Empty hidden={hasMatches}>
      <Empty.Header>
        <Empty.Title>No terms match</Empty.Title>
        <Empty.Description>Try a shorter word.</Empty.Description>
      </Empty.Header>
    </Empty>
  );
}

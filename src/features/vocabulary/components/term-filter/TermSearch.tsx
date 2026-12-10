'use client';

import { IconSearch } from '@tabler/icons-react';

import { InputGroup } from '@/components/ui/InputGroup';
import { useTermFilter } from '../../hooks/useTermFilter';

export function TermSearch() {
  const { query, setQuery, visibleIds, totalCount } = useTermFilter();
  const isFiltered = visibleIds.size !== totalCount;

  return (
    <InputGroup className="h-11 max-w-md">
      <InputGroup.Addon>
        <IconSearch />
      </InputGroup.Addon>
      <InputGroup.Input
        type="search"
        aria-label="Search terms"
        placeholder="Search terms"
        autoComplete="off"
        value={query}
        onChange={event => {
          setQuery(event.target.value);
        }}
      />
      <InputGroup.Addon align="inline-end">
        <span className="tabular-nums">
          {isFiltered
            ? `${String(visibleIds.size)} of ${String(totalCount)}`
            : `${String(totalCount)} terms`}
        </span>
      </InputGroup.Addon>
    </InputGroup>
  );
}

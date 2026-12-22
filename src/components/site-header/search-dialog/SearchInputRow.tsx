import type { KeyboardEvent, RefObject } from 'react';

import { Row } from '@/components/shared/Row';
import { Command } from '@/components/ui/Command';
import type { SearchCopy } from '@/types/search.types';

import { SearchClear } from './SearchClear';
import { SearchClose } from './SearchClose';
import { SearchScopeChip } from './SearchScopeChip';

type Props = {
  inputRef: RefObject<HTMLInputElement | null>;
  search: string;
  copy: SearchCopy;
  scopeTitle?: string;
  onSearchChange: (value: string) => void;
  onKeyDown: (event: KeyboardEvent<HTMLInputElement>) => void;
  onSearchAll: () => void;
  onClear: () => void;
};

export function SearchInputRow({
  inputRef,
  search,
  copy,
  scopeTitle,
  onSearchChange,
  onKeyDown,
  onSearchAll,
  onClear,
}: Props) {
  const hasSearch = search.length > 0;
  const placeholder =
    scopeTitle === undefined
      ? copy.placeholder
      : `Search ${scopeTitle.toLowerCase()}…`;

  return (
    <div className="shrink-0">
      <Row gap="sm" className="items-center">
        <Command.Input
          ref={inputRef}
          variant="bare"
          value={search}
          onValueChange={onSearchChange}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          startContent={
            scopeTitle !== undefined && (
              <SearchScopeChip
                title={scopeTitle}
                label={`Search all ${copy.noun.many}, not only ${scopeTitle.toLowerCase()}`}
                onLeave={onSearchAll}
              />
            )
          }
          endContent={hasSearch && <SearchClear onClear={onClear} />}
        />
        <SearchClose />
      </Row>
    </div>
  );
}

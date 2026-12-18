'use client';

import { type KeyboardEvent, useRef, useState } from 'react';

import { Row } from '@/components/shared/Row';
import { Command } from '@/components/ui/Command';
import { Separator } from '@/components/ui/Separator';
import type {
  SearchControls,
  SearchCopy,
  SearchGroupOf,
  SearchLink,
  SearchRenderers,
  SearchScope,
} from '@/types/search.types';

import { SearchClear } from './SearchClear';
import { SearchClose } from './SearchClose';
import { SearchFooter } from './SearchFooter';
import { SearchPreview } from './SearchPreview';
import { SearchResults } from './SearchResults';
import { SearchScopeChip } from './SearchScopeChip';

const keys = { backspace: 'Backspace' } as const;

type Props<Link extends SearchLink> = SearchControls &
  SearchRenderers<Link> & {
    copy: SearchCopy;
    groups: SearchGroupOf<Link>[];
    scope?: SearchScope<Link>;
  };

export function SearchDialog<Link extends SearchLink>({
  open,
  onOpenChange,
  onSelect,
  copy,
  groups,
  scope,
  renderResult,
  renderPreview,
}: Props<Link>) {
  const [search, setSearch] = useState('');
  const [isScoped, setIsScoped] = useState(true);
  const [wasOpen, setWasOpen] = useState(open);
  const inputRef = useRef<HTMLInputElement>(null);
  const activeScope = isScoped ? scope : undefined;
  const hasSearch = search.length > 0;
  const visibleGroups = activeScope?.groups ?? groups;
  const isReopening = open && !wasOpen;
  const hasOpenChanged = open !== wasOpen;

  if (hasOpenChanged) {
    setWasOpen(open);
    if (isReopening) {
      setSearch('');
      setIsScoped(true);
    }
  }

  const searchAll = () => {
    setIsScoped(false);
    inputRef.current?.focus();
  };

  const clearSearch = () => {
    setSearch('');
    inputRef.current?.focus();
  };

  const leaveScopeOnBackspace = (event: KeyboardEvent<HTMLInputElement>) => {
    const isBackspace = event.key === keys.backspace;
    const isEmpty = search.length === 0;
    if (isBackspace && isEmpty) setIsScoped(false);
  };

  return (
    <Command.Dialog
      open={open}
      onOpenChange={onOpenChange}
      title={copy.title}
      description={copy.description}
      variant="search"
    >
      <Command variant="bare" filter={matchScore}>
        <div className="shrink-0 pr-3">
          <Row className="items-center">
            <Command.Input
              ref={inputRef}
              variant="bare"
              value={search}
              onValueChange={setSearch}
              onKeyDown={leaveScopeOnBackspace}
              placeholder={searchPlaceholder(copy, activeScope)}
              startContent={
                activeScope && (
                  <SearchScopeChip
                    title={activeScope.title}
                    label={`Search all ${copy.noun.many}, not only ${activeScope.title.toLowerCase()}`}
                    onLeave={searchAll}
                  />
                )
              }
              endContent={hasSearch && <SearchClear onClear={clearSearch} />}
            />
            <SearchClose />
          </Row>
        </div>
        <Separator />
        <div className="flex min-h-0 flex-1">
          <SearchResults
            groups={visibleGroups}
            search={search}
            noun={copy.noun}
            onSelect={onSelect}
            onClear={clearSearch}
            wider={
              activeScope && {
                scopeTitle: activeScope.title,
                onSearchAll: searchAll,
              }
            }
            renderResult={renderResult}
          />
          <SearchPreview
            groups={visibleGroups}
            renderPreview={renderPreview}
            onNavigate={() => {
              onOpenChange(false);
            }}
          />
        </div>
        <SearchFooter noun={copy.noun} />
      </Command>
    </Command.Dialog>
  );
}

function searchPlaceholder<Link extends SearchLink>(
  copy: SearchCopy,
  scope?: SearchScope<Link>,
) {
  if (scope === undefined) return copy.placeholder;
  return `Search ${scope.title.toLowerCase()}…`;
}

const isMatch = 1;
const isMiss = 0;

function matchScore(_value: string, search: string, keywords: string[] = []) {
  const query = search.trim().toLowerCase();
  const text = keywords.join(' ').toLowerCase();
  return text.includes(query) ? isMatch : isMiss;
}

'use client';

import { Command } from '@/components/ui/Command';
import { Separator } from '@/components/ui/Separator';
import { useSearchState } from '@/hooks/useSearchState';
import type {
  SearchControls,
  SearchCopy,
  SearchGroupOf,
  SearchLink,
  SearchRenderers,
  SearchScope,
} from '@/types/search.types';

import { SearchFooter } from './SearchFooter';
import { SearchInputRow } from './SearchInputRow';
import { SearchPreview } from './SearchPreview';
import { SearchResults } from './SearchResults';

type Props<Link extends SearchLink> = SearchControls &
  SearchRenderers<Link> & {
    copy: SearchCopy;
    groups: SearchGroupOf<Link>[];
    scope?: SearchScope<Link>;
    getSearchText: (groupTitle: string, link: Link) => string;
  };

export function SearchDialog<Link extends SearchLink>({
  open,
  onOpenChange,
  onSelect,
  copy,
  groups,
  scope,
  getSearchText,
  renderResult,
  renderPreview,
}: Props<Link>) {
  const state = useSearchState(open, groups, scope, getSearchText);
  const { activeScope, filtered, renderedGroups, activeHref } = state;

  return (
    <Command.Dialog
      open={open}
      onOpenChange={onOpenChange}
      title={copy.title}
      description={copy.description}
      variant="search"
    >
      <Command
        variant="bare"
        shouldFilter={false}
        value={activeHref}
        onValueChange={state.setSelectedHref}
      >
        <SearchInputRow
          inputRef={state.inputRef}
          search={state.search}
          copy={copy}
          scopeTitle={activeScope?.title}
          onSearchChange={state.updateSearch}
          onKeyDown={state.leaveScopeOnBackspace}
          onSearchAll={state.searchAll}
          onClear={state.clearSearch}
        />
        <Separator />
        <div className="flex min-h-0 flex-1">
          <SearchResults
            groups={renderedGroups}
            activeHref={activeHref}
            totalCount={filtered.totalCount}
            hasMore={state.hasMore}
            onLoadMore={state.loadMore}
            search={state.search}
            noun={copy.noun}
            onSelect={onSelect}
            onClear={state.clearSearch}
            wider={
              activeScope && {
                scopeTitle: activeScope.title,
                onSearchAll: state.searchAll,
              }
            }
            renderResult={renderResult}
          />
          <SearchPreview
            activeEntry={filtered.entryByHref.get(activeHref)}
            renderPreview={renderPreview}
            onNavigate={() => {
              onOpenChange(false);
            }}
          />
        </div>
        <SearchFooter count={filtered.totalCount} noun={copy.noun} />
      </Command>
    </Command.Dialog>
  );
}

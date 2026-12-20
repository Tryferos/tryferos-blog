import { Fragment, useEffect, useRef } from 'react';

import { Command } from '@/components/ui/Command';
import { ScrollArea } from '@/components/ui/ScrollArea';
import type {
  SearchCopy,
  SearchGroupOf,
  SearchLink,
  SearchRenderers,
  SearchWider,
} from '@/types/search.types';

import { SearchEmpty } from './SearchEmpty';

const loadMoreMargin = '200px';

type Props<Link extends SearchLink> = Pick<
  SearchRenderers<Link>,
  'renderResult'
> & {
  groups: SearchGroupOf<Link>[];
  activeHref: string;
  totalCount: number;
  hasMore: boolean;
  onLoadMore: () => void;
  search: string;
  noun: SearchCopy['noun'];
  onSelect: (href: string) => void;
  onClear: () => void;
  wider?: SearchWider;
};

export function SearchResults<Link extends SearchLink>({
  groups,
  activeHref,
  totalCount,
  hasMore,
  onLoadMore,
  search,
  noun,
  onSelect,
  onClear,
  wider,
  renderResult,
}: Props<Link>) {
  const listRef = useRef<HTMLDivElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const hasResults = totalCount > 0;

  useEffect(() => {
    const hasActiveHref = activeHref !== '';
    if (!hasActiveHref) return;
    listRef.current
      ?.querySelector(
        `[data-slot="command-item"][data-value="${CSS.escape(activeHref)}"]`,
      )
      ?.scrollIntoView({ block: 'nearest' });
  }, [activeHref]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!hasMore || !sentinel) return undefined;

    const viewport = sentinel.closest('[data-slot="scroll-area-viewport"]');
    const observer = new IntersectionObserver(
      entries => {
        const isVisible = entries.some(entry => entry.isIntersecting);
        if (isVisible) onLoadMore();
      },
      { root: viewport, rootMargin: loadMoreMargin },
    );
    observer.observe(sentinel);
    return () => {
      observer.disconnect();
    };
  }, [hasMore, onLoadMore]);

  if (!hasResults) {
    return (
      <div className="min-w-0 flex-1">
        <SearchEmpty
          search={search}
          noun={noun}
          onClear={onClear}
          wider={wider}
        />
      </div>
    );
  }

  return (
    <ScrollArea className="min-h-0 min-w-0 flex-1 md:w-96 md:flex-none">
      <Command.List ref={listRef} variant="pane">
        {groups.map(group => (
          <Command.Group
            key={group.title}
            heading={group.title}
            variant="strong"
          >
            {group.links.map(link => (
              <Fragment key={link.href}>
                {renderResult({ group, link, search, onSelect })}
              </Fragment>
            ))}
          </Command.Group>
        ))}
        {hasMore && <div ref={sentinelRef} aria-hidden className="h-1" />}
      </Command.List>
    </ScrollArea>
  );
}

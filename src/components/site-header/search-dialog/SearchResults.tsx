import { Fragment } from 'react';
import { useCommandState } from 'cmdk';

import { Command } from '@/components/ui/Command';
import { ScrollArea } from '@/components/ui/ScrollArea';
import { cn } from 'cn';
import type {
  SearchCopy,
  SearchGroupOf,
  SearchLink,
  SearchRenderers,
  SearchWider,
} from '@/types/search.types';

import { SearchEmpty } from './SearchEmpty';

type Props<Link extends SearchLink> = Pick<
  SearchRenderers<Link>,
  'renderResult'
> & {
  groups: SearchGroupOf<Link>[];
  search: string;
  noun: SearchCopy['noun'];
  onSelect: (href: string) => void;
  onClear: () => void;
  wider?: SearchWider;
};

export function SearchResults<Link extends SearchLink>({
  groups,
  search,
  noun,
  onSelect,
  onClear,
  wider,
  renderResult,
}: Props<Link>) {
  const hasResults = useCommandState(state => state.filtered.count > 0);
  return (
    <>
      <ScrollArea
        className={cn(
          'min-h-0 min-w-0 flex-1',
          hasResults && 'md:w-96 md:flex-none',
          !hasResults && 'hidden',
        )}
      >
        <Command.List variant="pane">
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
        </Command.List>
      </ScrollArea>
      <Command.Empty variant="bare" className="min-w-0 flex-1">
        <SearchEmpty
          search={search}
          noun={noun}
          onClear={onClear}
          wider={wider}
        />
      </Command.Empty>
    </>
  );
}

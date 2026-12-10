'use client';

import { useState } from 'react';

import { Row } from '@/components/shared/Row';
import { Command } from '@/components/ui/Command';
import { Separator } from '@/components/ui/Separator';
import type {
  SearchControls,
  SearchCopy,
  SearchGroupOf,
  SearchLink,
  SearchRenderers,
} from '@/types/search.types';

import { SearchClose } from './SearchClose';
import { SearchFooter } from './SearchFooter';
import { SearchPreview } from './SearchPreview';
import { SearchResults } from './SearchResults';

type Props<Link extends SearchLink> = SearchControls &
  SearchRenderers<Link> & {
    copy: SearchCopy;
    groups: SearchGroupOf<Link>[];
  };

export function SearchDialog<Link extends SearchLink>({
  open,
  onOpenChange,
  onSelect,
  copy,
  groups,
  renderResult,
  renderPreview,
}: Props<Link>) {
  const [search, setSearch] = useState('');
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
              variant="bare"
              value={search}
              onValueChange={setSearch}
              placeholder={copy.placeholder}
            />
            <SearchClose />
          </Row>
        </div>
        <Separator />
        <div className="flex min-h-0 flex-1">
          <SearchResults
            groups={groups}
            search={search}
            noun={copy.noun}
            onSelect={onSelect}
            onGroupPick={setSearch}
            renderResult={renderResult}
          />
          <SearchPreview
            groups={groups}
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

const isMatch = 1;
const isMiss = 0;

function matchScore(_value: string, search: string, keywords: string[] = []) {
  const query = search.trim().toLowerCase();
  const text = keywords.join(' ').toLowerCase();
  return text.includes(query) ? isMatch : isMiss;
}

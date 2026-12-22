import { Row } from '@/components/shared/Row';
import { Button } from '@/components/ui/Button';
import { Empty } from '@/components/ui/Empty';
import type { SearchCopy, SearchWider } from '@/types/search.types';

import { SearchEmptySketch } from './SearchEmptySketch';

type Props = {
  search: string;
  noun: SearchCopy['noun'];
  onClear: () => void;
  wider?: SearchWider;
};

export function SearchEmpty({ search, noun, onClear, wider }: Props) {
  const query = search.trim();
  return (
    <Empty className="h-full">
      <Empty.Header className="w-full">
        <Empty.Media>
          <SearchEmptySketch />
        </Empty.Media>
        <Empty.Title className="max-w-full min-w-0">
          <span className="flex max-w-full min-w-0">
            <span className="shrink-0 whitespace-pre">Nothing found for “</span>
            <span className="truncate">{query}</span>
            <span className="shrink-0">”</span>
          </span>
        </Empty.Title>
        <Empty.Description>
          {wider === undefined
            ? 'Check the spelling, or try a shorter or simpler word.'
            : `It isn’t in ${wider.scopeTitle.toLowerCase()}, but it may be in another section.`}
        </Empty.Description>
      </Empty.Header>
      <Empty.Content>
        <Row gap="sm" className="justify-center">
          {wider && (
            <Button
              variant="playback-primary"
              size="pill"
              onClick={wider.onSearchAll}
            >
              Search all {noun.many}
            </Button>
          )}
          <Button variant="playback" size="pill" onClick={onClear}>
            Clear search
          </Button>
        </Row>
      </Empty.Content>
    </Empty>
  );
}

import { IconSearchOff } from '@tabler/icons-react';

import { Row } from '@/components/shared/Row';
import { Button } from '@/components/ui/Button';
import { Empty } from '@/components/ui/Empty';
import type { SearchCopy } from '@/types/search.types';

type Props = {
  search: string;
  noun: SearchCopy['noun'];
  groupTitles: string[];
  onGroupPick: (title: string) => void;
  onSearchAll?: () => void;
};

export function SearchEmpty({
  search,
  noun,
  groupTitles,
  onGroupPick,
  onSearchAll,
}: Props) {
  return (
    <Empty className="h-full">
      <Empty.Header>
        <Empty.Media variant="tile">
          <IconSearchOff />
        </Empty.Media>
        <Empty.Title>
          No {noun.many} match “{search.trim()}”
        </Empty.Title>
        <Empty.Description>
          Try a shorter word, or start from one of the groups below.
        </Empty.Description>
      </Empty.Header>
      <Empty.Content>
        {onSearchAll && (
          <Button variant="default" size="pill" onClick={onSearchAll}>
            Search all {noun.many}
          </Button>
        )}
        <Row
          render={<ul />}
          wrap

          gap="sm"
          className="max-w-xl justify-center"
        >
          {groupTitles.map(title => (
            <li key={title}>
              <Button
                variant="outline"
                size="chip"
                onClick={() => {
                  onGroupPick(title);
                }}
              >
                {title}
              </Button>
            </li>
          ))}
        </Row>
      </Empty.Content>
    </Empty>
  );
}

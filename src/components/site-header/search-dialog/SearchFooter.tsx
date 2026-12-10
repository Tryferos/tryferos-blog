import {
  IconArrowDown,
  IconArrowUp,
  IconCornerDownLeft,
} from '@tabler/icons-react';
import { useCommandState } from 'cmdk';

import { Row } from '@/components/shared/Row';
import { Kbd } from '@/components/ui/Kbd';
import { Separator } from '@/components/ui/Separator';
import type { SearchCopy } from '@/types/search.types';

const singleResult = 1;

type Props = { noun: SearchCopy['noun'] };

export function SearchFooter({ noun }: Props) {
  const count = useCommandState(state => state.filtered.count);
  const isSingleResult = count === singleResult;
  return (
    <div className="shrink-0 max-md:hidden">
      <Separator />
      <div className="bg-muted/50 px-4 py-2.5 text-xs text-muted-foreground">
        <Row gap="md" className="items-center">
          <Row gap="xs" className="items-center">
            <Kbd.Group>
              <Kbd>
                <IconArrowUp />
              </Kbd>
              <Kbd>
                <IconArrowDown />
              </Kbd>
            </Kbd.Group>
            to move
          </Row>
          <Row gap="xs" className="items-center">
            <Kbd>
              <IconCornerDownLeft />
            </Kbd>
            to open
          </Row>
          <span className="ml-auto" aria-live="polite">
            {count} {isSingleResult ? noun.one : noun.many}
          </span>
        </Row>
      </div>
    </div>
  );
}

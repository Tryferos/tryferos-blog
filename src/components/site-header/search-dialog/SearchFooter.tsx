import {
  IconArrowDown,
  IconArrowUp,
  IconCornerDownLeft,
} from '@tabler/icons-react';

import { Row } from '@/components/shared/Row';
import { Kbd } from '@/components/ui/Kbd';
import type { SearchCopy } from '@/types/search.types';

const singleResult = 1;

type Props = { count: number; noun: SearchCopy['noun'] };

export function SearchFooter({ count, noun }: Props) {
  const isSingleResult = count === singleResult;
  return (
    <div className="shrink-0 max-md:hidden">
      <div className="px-2 text-xs text-muted-foreground">
        <Row gap="md" className="items-center">
          <Row gap="xs" className="items-center">
            <Kbd.Group>
              <Kbd variant="raised">
                <IconArrowUp />
              </Kbd>
              <Kbd variant="raised">
                <IconArrowDown />
              </Kbd>
            </Kbd.Group>
            to move
          </Row>
          <Row gap="xs" className="items-center">
            <Kbd variant="raised">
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

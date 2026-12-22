import {
  IconArrowDown,
  IconArrowUp,
  IconCornerDownLeft,
} from '@tabler/icons-react';

import { DrumCounter } from '@/components/shared/DrumCounter';
import { Row } from '@/components/shared/Row';
import { Kbd } from '@/components/ui/Kbd';
import type { SearchCopy } from '@/types/search.types';

const singleResult = 1;
const countDigits = 4;

type Props = { count: number; noun: SearchCopy['noun'] };

export function SearchFooter({ count, noun }: Props) {
  const isSingleResult = count === singleResult;
  const countedNoun = isSingleResult ? noun.one : noun.many;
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
          <Row gap="sm" className="ml-auto items-center">
            <DrumCounter value={count} digits={countDigits} size="sm" />
            <span aria-hidden>{countedNoun}</span>
            <span className="sr-only" aria-live="polite">
              {count} {countedNoun}
            </span>
          </Row>
        </Row>
      </div>
    </div>
  );
}

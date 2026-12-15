import { Children, type ReactElement } from 'react';

import { Row } from '@/components/shared/Row';

type Props = { children: ReactElement[] };

export function MetaLine({ children }: Props) {
  return (
    <div className="text-sm text-muted-foreground">
      <Row gap="sm" wrap className="items-center">
        {Children.map(children, (item, index) => (
          <>
            {index > 0 && <span aria-hidden>·</span>}
            {item}
          </>
        ))}
      </Row>
    </div>
  );
}

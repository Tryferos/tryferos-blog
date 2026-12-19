import type { ReactNode } from 'react';

import { Row } from '@/components/shared/Row';
import { Separator } from '@/components/ui/Separator';

type Props = { urls: ReactNode; children: ReactNode };

export function BrowserWindow({ urls, children }: Props) {
  return (
    <div className="reward-browser absolute flex flex-col overflow-hidden rounded-lg border bg-background shadow-lg">
      <div
        data-part="browser-bar"
        className="flex h-6 shrink-0 items-center bg-muted px-2.5"
      >
        <Row gap="xs">
          <span className="size-1.5 rounded-full bg-foreground/15" />
          <span className="size-1.5 rounded-full bg-foreground/15" />
          <span className="size-1.5 rounded-full bg-foreground/15" />
        </Row>
        <div
          data-part="address"
          className="relative mx-auto h-4 w-52 rounded-sm bg-background text-3xs text-muted-foreground"
        >
          {urls}
        </div>
      </div>
      <Separator />
      <div className="relative flex-1">{children}</div>
    </div>
  );
}

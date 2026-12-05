import { IconAdjustmentsHorizontal } from '@tabler/icons-react';
import type { ReactNode } from 'react';

import { Callout } from './Callout.shared';

type Props = { children: ReactNode };

export function Optional({ children }: Props) {
  return (
    <Callout icon={IconAdjustmentsHorizontal} label="Optional" tone="muted">
      {children}
    </Callout>
  );
}

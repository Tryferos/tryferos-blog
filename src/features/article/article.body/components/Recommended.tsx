import { IconStarFilled } from '@tabler/icons-react';
import type { ReactNode } from 'react';

import { Callout } from '@/components/shared/Callout';

type Props = { label: string; children: ReactNode };

export function Recommended({ label, children }: Props) {
  return (
    <Callout icon={IconStarFilled} label={`Recommended: ${label}`}>
      {children}
    </Callout>
  );
}

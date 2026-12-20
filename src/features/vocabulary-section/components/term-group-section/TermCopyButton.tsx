import type { ReactNode } from 'react';

import { Button } from '@/components/ui/Button';

type Props = { value: string; children: ReactNode };

export function TermCopyButton({ value, children }: Props) {
  return (
    <Button.Static variant="ghost" size="inline" data-copy-term={value}>
      {children}
      <span
        aria-hidden
        data-icon="inline-end"
        className="copy-icon-mask opacity-0 transition-opacity group-hover/button:opacity-100 group-focus-visible/button:opacity-100 group-data-copied/button:opacity-100"
      />
    </Button.Static>
  );
}

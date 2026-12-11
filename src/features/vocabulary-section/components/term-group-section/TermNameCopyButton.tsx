'use client';

import { IconCopy } from '@tabler/icons-react';

import { Button } from '@/components/ui/Button';
import { copyToClipboard } from '@/lib/copy-to-clipboard';

type Props = { name: string };

export function TermNameCopyButton({ name }: Props) {
  return (
    <Button
      variant="ghost"
      size="inline"
      aria-label={`Copy “${name}”`}
      onClick={() => {
        void copyToClipboard(name, `Copied “${name}”`);
      }}
    >
      {name}
      <IconCopy
        aria-hidden
        data-icon="inline-end"
        className="opacity-0 transition-opacity group-hover/button:opacity-100 group-focus-visible/button:opacity-100"
      />
    </Button>
  );
}

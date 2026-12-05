'use client';

import { IconShare3 } from '@tabler/icons-react';

import { IconButton } from '@/components/shared/IconButton';
import { copyToClipboard } from '../../lib/copy-to-clipboard';

type Props = { title: string };

export function ShareButton({ title }: Props) {
  return (
    <IconButton
      variant="outline"
      tooltip="Share"
      onClick={() => {
        void share(title);
      }}
    >
      <IconShare3 />
    </IconButton>
  );
}

async function share(title: string) {
  const url = window.location.href;
  const canUseShareSheet = 'share' in navigator;
  if (!canUseShareSheet) return copyToClipboard(url, 'Link copied');
  try {
    await navigator.share({ title, url });
  } catch {
    // The reader closed the share sheet.
  }
}

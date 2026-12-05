'use client';

import { IconShare3 } from '@tabler/icons-react';

import { IconButton } from '@/components/shared/IconButton';
import { copyToClipboard } from '../../lib/copy-to-clipboard';

const shareAbortError = 'AbortError';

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
  const data = { title, url };
  const canUseShareSheet = 'canShare' in navigator && navigator.canShare(data);
  if (!canUseShareSheet) return copyToClipboard(url, 'Link copied');
  try {
    await navigator.share(data);
  } catch (error) {
    const isClosedByReader =
      error instanceof DOMException && error.name === shareAbortError;
    if (!isClosedByReader) await copyToClipboard(url, 'Link copied');
  }
}

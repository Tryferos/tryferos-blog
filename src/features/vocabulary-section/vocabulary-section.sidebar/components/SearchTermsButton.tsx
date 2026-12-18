'use client';

import { IconSearch } from '@tabler/icons-react';

import { IconButton } from '@/components/shared/IconButton';
import { openSearch } from '@/lib/open-search';

export function SearchTermsButton() {
  return (
    <IconButton
      tooltip="Search terms"
      variant="ghost"
      size="icon-xs"
      onClick={openSearch}
    >
      <IconSearch />
    </IconButton>
  );
}

'use client';

import { IconSearch } from '@tabler/icons-react';

import { Button } from '@/components/ui/Button';
import { openSearch } from '@/lib/open-search';

export function SearchTermsButton() {
  return (
    <Button variant="ghost" size="xs" onClick={openSearch} className="-my-1">
      <IconSearch data-icon="inline-start" />
      Search
    </Button>
  );
}

'use client';

import { Button } from '@/components/ui/Button';
import { openSearch } from '@/lib/open-search';

export function SearchTermsButton() {
  return (
    <Button variant="ghost" size="xs" onClick={openSearch} className="-my-1">
      Find
    </Button>
  );
}

import { IconStarFilled } from '@tabler/icons-react';

import { Badge } from '@/components/ui/Badge';

export function Recommended() {
  return (
    <Badge className="ml-2 align-middle">
      <IconStarFilled aria-hidden data-icon="inline-start" />
      Recommended
    </Badge>
  );
}

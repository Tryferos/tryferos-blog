import { IconArrowLeft } from '@tabler/icons-react';

import { Link } from '@/components/shared/Link';
import { legacySiteUrl } from '@/data/site.config';

export function PreAiLink() {
  return (
    <Link href={legacySiteUrl} variant="ghost" prefetch={false}>
      <IconArrowLeft aria-hidden data-icon="inline-start" />
      Pre-AI
    </Link>
  );
}

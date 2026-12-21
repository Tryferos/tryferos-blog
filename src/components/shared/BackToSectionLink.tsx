'use client';

import { IconArrowLeft } from '@tabler/icons-react';

import { Link } from '@/components/shared/Link';
import { returnQuietlyTo } from '@/lib/quiet-term-return';

type Props = { href: string; sectionTitle: string };

export function BackToSectionLink({ href, sectionTitle }: Props) {
  return (
    <Link
      href={href}
      variant="ghost"
      className="-ml-2.5"
      prefetch
      onNavigate={() => {
        returnQuietlyTo(href);
      }}
    >
      <IconArrowLeft />
      Back to {sectionTitle.toLowerCase()}
    </Link>
  );
}

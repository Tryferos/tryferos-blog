import { IconArrowLeft } from '@tabler/icons-react';

import { Link } from '@/components/shared/Link';

type Props = { href: string; sectionTitle: string };

export function BackToSectionLink({ href, sectionTitle }: Props) {
  return (
    <Link href={href} variant="ghost" className="-ml-2.5" prefetch>
      <IconArrowLeft />
      Back to {sectionTitle.toLowerCase()}
    </Link>
  );
}

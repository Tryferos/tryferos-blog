import { IconArrowLeft } from '@tabler/icons-react';

import { Link } from '@/components/shared/Link';

type Props = { href: string; label: string };

export function BackLink({ href, label }: Props) {
  return (
    <Link href={href} variant="ghost" className="shrink-0">
      <IconArrowLeft aria-hidden data-icon="inline-start" />
      {label}
    </Link>
  );
}

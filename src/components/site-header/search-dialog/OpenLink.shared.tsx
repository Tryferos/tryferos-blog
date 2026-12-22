import { IconCornerDownLeft } from '@tabler/icons-react';

import { Link } from '@/components/shared/Link';
import { Kbd } from '@/components/ui/Kbd';

type Props = { href: string; label: string; onNavigate: () => void };

export function OpenLink({ href, label, onNavigate }: Props) {
  return (
    <Link
      href={href}
      onNavigate={onNavigate}
      variant="playback-primary"
      size="lg"
    >
      {label}
      <Kbd variant="inverted">
        <IconCornerDownLeft />
      </Kbd>
    </Link>
  );
}

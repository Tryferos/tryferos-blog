import { IconX } from '@tabler/icons-react';

import { Button } from '@/components/ui/Button';

type Props = { title: string; label: string; onLeave: () => void };

export function SearchScopeChip({ title, label, onLeave }: Props) {
  return (
    <Button
      variant="secondary"
      size="xs"
      tabIndex={-1}
      onMouseDown={event => {
        event.preventDefault();
      }}
      onClick={onLeave}
      aria-label={label}
    >
      {title}
      <IconX data-icon="inline-end" />
    </Button>
  );
}

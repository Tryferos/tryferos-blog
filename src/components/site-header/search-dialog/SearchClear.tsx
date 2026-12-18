import { IconX } from '@tabler/icons-react';

import { IconButton } from '@/components/shared/IconButton';

type Props = { onClear: () => void };

export function SearchClear({ onClear }: Props) {
  return (
    <IconButton
      tooltip="Clear search"
      variant="ghost"
      size="icon-sm"
      onClick={onClear}
    >
      <IconX />
    </IconButton>
  );
}

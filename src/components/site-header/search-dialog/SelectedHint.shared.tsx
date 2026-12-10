import { IconCornerDownLeft } from '@tabler/icons-react';

import { Kbd } from '@/components/ui/Kbd';

export function SelectedHint() {
  return (
    <span className="invisible group-data-selected/command-item:visible max-md:hidden">
      <Kbd variant="raised">
        <IconCornerDownLeft />
      </Kbd>
    </span>
  );
}

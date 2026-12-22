'use client';

import type { ComponentProps } from 'react';

import { Button } from '@/components/ui/Button';
import { Tooltip } from '@/components/ui/Tooltip';

type Props = ComponentProps<typeof Button> & {
  tooltip: string;
  size?:
    'icon' | 'icon-xs' | 'icon-sm' | 'icon-lg' | 'icon-field' | 'icon-playback';
};

export function IconButton({ tooltip, size = 'icon', ...props }: Props) {
  return (
    <Tooltip>
      <Tooltip.Trigger
        render={<Button size={size} aria-label={tooltip} {...props} />}
      />
      <Tooltip.Content>{tooltip}</Tooltip.Content>
    </Tooltip>
  );
}

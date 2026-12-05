'use client';

import type { ComponentProps } from 'react';

import { Button } from '@/components/ui/Button';
import { Tooltip } from '@/components/ui/Tooltip';

type Props = ComponentProps<typeof Button> & {
  tooltip: string;
  tooltipSide?: ComponentProps<typeof Tooltip.Content>['side'];
  size?: 'icon' | 'icon-xs' | 'icon-sm' | 'icon-lg';
};

export function IconButton({
  tooltip,
  tooltipSide,
  size = 'icon',
  ...props
}: Props) {
  return (
    <Tooltip>
      <Tooltip.Trigger
        render={<Button size={size} aria-label={tooltip} {...props} />}
      />
      <Tooltip.Content side={tooltipSide}>{tooltip}</Tooltip.Content>
    </Tooltip>
  );
}

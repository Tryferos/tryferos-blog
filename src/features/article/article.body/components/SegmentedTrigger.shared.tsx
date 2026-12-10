'use client';

import * as m from 'motion/react-m';
import type { ReactNode } from 'react';

import { ToggleGroup } from '@/components/ui/ToggleGroup';
import { Tooltip } from '@/components/ui/Tooltip';
import { selectedSegmentTransition } from '@/data/motion.tokens';

type Props = {
  value: string;
  isSelected: boolean;
  tooltip?: string;
  children: ReactNode;
};

export function SegmentedTrigger({
  value,
  isSelected,
  tooltip,
  children,
}: Props) {
  const item = (
    <ToggleGroup.Item value={value} aria-label={tooltip}>
      {isSelected && (
        <m.span
          layoutId="selected-segment"
          transition={selectedSegmentTransition}
          className="absolute inset-0 -z-10 rounded-md border bg-background shadow-sm"
        />
      )}
      {children}
    </ToggleGroup.Item>
  );

  if (tooltip === undefined) return item;

  return (
    <Tooltip>
      <Tooltip.Trigger render={item} />
      <Tooltip.Content>{tooltip}</Tooltip.Content>
    </Tooltip>
  );
}

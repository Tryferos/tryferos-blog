'use client';

import * as m from 'motion/react-m';
import type { ComponentProps, ReactNode } from 'react';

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
  if (tooltip === undefined) {
    return (
      <SegmentedTriggerItem value={value} isSelected={isSelected}>
        {children}
      </SegmentedTriggerItem>
    );
  }

  return (
    <Tooltip>
      <Tooltip.Trigger
        render={
          <SegmentedTriggerItem
            value={value}
            isSelected={isSelected}
            aria-label={tooltip}
          >
            {children}
          </SegmentedTriggerItem>
        }
      />
      <Tooltip.Content>{tooltip}</Tooltip.Content>
    </Tooltip>
  );
}

type SegmentedTriggerItemProps = ComponentProps<typeof ToggleGroup.Item> & {
  isSelected: boolean;
};

function SegmentedTriggerItem({
  isSelected,
  children,
  ...props
}: SegmentedTriggerItemProps) {
  return (
    <ToggleGroup.Item {...props}>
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
}

'use client';

import * as m from 'motion/react-m';
import type { ReactNode } from 'react';

import { ToggleGroup } from '@/components/ui/ToggleGroup';
import { selectedSegmentTransition } from '@/data/motion.tokens';

type Props = { value: string; isSelected: boolean; children: ReactNode };

export function SegmentedTrigger({ value, isSelected, children }: Props) {
  return (
    <ToggleGroup.Item value={value}>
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

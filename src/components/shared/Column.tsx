import { cva, type VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';
import type { ComponentProps } from 'react';

import { gaps } from '@/data/layout.tokens';
import { cn } from '@/lib/utils';

type Props = ComponentProps<'div'> &
  VariantProps<typeof columnVariants> & { asChild?: boolean };

export function Column({ className, gap, asChild = false, ...props }: Props) {
  const Comp = asChild ? Slot.Root : 'div';
  return (
    <Comp
      data-slot="column"
      className={cn(columnVariants({ gap, className }))}
      {...props}
    />
  );
}

const columnVariants = cva('flex flex-col', {
  variants: {
    gap: gaps,
  },
  defaultVariants: { gap: 'none' },
});

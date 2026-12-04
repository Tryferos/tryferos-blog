'use client';

import { cva, type VariantProps } from 'class-variance-authority';
import { Separator as SeparatorPrimitive } from '@base-ui/react/separator';
import { cn } from '@/lib/utils';

const separatorVariants = cva(
  'shrink-0 data-horizontal:h-px data-horizontal:w-full data-vertical:w-px data-vertical:self-stretch',
  {
    variants: {
      variant: {
        default: 'bg-border',
        strong: 'bg-foreground/25',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

function Separator({
  className,
  orientation = 'horizontal',
  decorative = true,
  variant,
  ...props
}: SeparatorPrimitive.Props &
  VariantProps<typeof separatorVariants> & { decorative?: boolean }) {
  return (
    <SeparatorPrimitive
      data-slot="separator"
      orientation={orientation}
      {...(decorative && { role: 'none', 'aria-orientation': undefined })}
      className={cn(separatorVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Separator };

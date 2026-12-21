'use client';

import { cva, type VariantProps } from 'class-variance-authority';
import { Separator as SeparatorPrimitive } from '@base-ui/react/separator';
import { cn } from 'cn';

const separatorVariants = cva(
  'shrink-0 data-horizontal:h-px data-horizontal:w-full data-vertical:w-px data-vertical:self-stretch',
  {
    variants: {
      variant: {
        default: 'bg-border',
        strong: 'bg-foreground/25',
      },
      size: {
        default: '',
        thick: 'data-horizontal:h-0.5 data-vertical:w-0.5',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

function Separator({
  className,
  orientation = 'horizontal',
  decorative = true,
  variant,
  size,
  ...props
}: SeparatorPrimitive.Props &
  VariantProps<typeof separatorVariants> & { decorative?: boolean }) {
  return (
    <SeparatorPrimitive
      data-slot="separator"
      orientation={orientation}
      {...(decorative && { role: 'none', 'aria-orientation': undefined })}
      className={cn(separatorVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Separator };

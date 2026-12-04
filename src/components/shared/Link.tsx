import type { VariantProps } from 'class-variance-authority';
import NextLink from 'next/link';
import type { ComponentProps } from 'react';

import { buttonVariants } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

type Props = ComponentProps<typeof NextLink> &
  VariantProps<typeof buttonVariants>;

export function Link({ className, variant = 'link', size, ...props }: Props) {
  return (
    <NextLink
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

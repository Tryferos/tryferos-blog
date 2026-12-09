import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from 'cn';

const skeletonVariants = cva('bg-muted motion-reduce:animate-none', {
  variants: {
    shape: {
      default: 'rounded-md',
      pill: 'rounded-full',
    },
    animation: {
      pulse: 'animate-pulse',
      shimmer: 'shimmer',
    },
  },
  defaultVariants: { shape: 'default', animation: 'pulse' },
});

function Skeleton({
  className,
  shape,
  animation,
  ...props
}: React.ComponentProps<'div'> & VariantProps<typeof skeletonVariants>) {
  return (
    <div
      data-slot="skeleton"
      className={cn(skeletonVariants({ shape, animation, className }))}
      {...props}
    />
  );
}

export { Skeleton };

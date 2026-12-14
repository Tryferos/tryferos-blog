import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { cva, type VariantProps } from 'class-variance-authority';

import { gaps } from '@/data/layout.tokens';
import { cn } from 'cn';

type Props = useRender.ComponentProps<'div'> &
  VariantProps<typeof gridVariants>;

export function Grid({ className, gap, render, ...props }: Props) {
  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(
      { className: cn(gridVariants({ gap, className })) },
      props,
    ),
    render,
    state: { slot: 'grid' },
  });
}

const gridVariants = cva('grid', {
  variants: {
    gap: gaps,
  },
  defaultVariants: { gap: 'none' },
});

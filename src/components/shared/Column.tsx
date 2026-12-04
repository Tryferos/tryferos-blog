import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { cva, type VariantProps } from 'class-variance-authority';

import { gaps } from '@/data/layout.tokens';
import { cn } from '@/lib/utils';

type Props = useRender.ComponentProps<'div'> &
  VariantProps<typeof columnVariants>;

export function Column({ className, gap, render, ...props }: Props) {
  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(
      { className: cn(columnVariants({ gap, className })) },
      props,
    ),
    render,
    state: { slot: 'column' },
  });
}

const columnVariants = cva('flex flex-col', {
  variants: {
    gap: gaps,
  },
  defaultVariants: { gap: 'none' },
});

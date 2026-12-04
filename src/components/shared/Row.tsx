import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { cva, type VariantProps } from 'class-variance-authority';

import { gaps } from '@/data/layout.tokens';
import { cn } from '@/lib/utils';

type Props = useRender.ComponentProps<'div'> & VariantProps<typeof rowVariants>;

export function Row({ className, gap, wrap, render, ...props }: Props) {
  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(
      { className: cn(rowVariants({ gap, wrap, className })) },
      props,
    ),
    render,
    state: { slot: 'row' },
  });
}

const rowVariants = cva('flex flex-row', {
  variants: {
    gap: gaps,
    wrap: { true: 'flex-wrap', false: 'flex-nowrap' },
  },
  defaultVariants: { gap: 'none' },
});

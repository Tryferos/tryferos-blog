import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { cva, type VariantProps } from 'class-variance-authority';

import { gaps } from '@/data/layout.tokens';
import { cn } from 'cn';

type Props = useRender.ComponentProps<'div'> &
  VariantProps<typeof columnVariants>;

export function Column({ className, gap, divided, render, ...props }: Props) {
  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(
      { className: cn(columnVariants({ gap, divided, className })) },
      props,
    ),
    render,
    state: { slot: 'column' },
  });
}

const columnVariants = cva('flex flex-col', {
  variants: {
    gap: gaps,
    divided: {
      true: 'divide-y divide-border *:py-6 *:first:pt-0 *:last:pb-0',
      false: '',
    },
  },
  defaultVariants: { gap: 'none' },
});

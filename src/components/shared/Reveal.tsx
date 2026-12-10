import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import type { CSSProperties } from 'react';

import {
  firstSectionDelaySeconds,
  revealOffsetPixels,
  sectionStaggerSeconds,
} from '@/data/motion.tokens';
import { cn } from 'cn';

type Props = useRender.ComponentProps<'div'> & {
  part: keyof typeof revealOffsetPixels;
  position?: number;
};

export function Reveal({ part, position, className, render, ...props }: Props) {
  const isStaggered = position !== undefined;
  const delaySeconds = isStaggered
    ? firstSectionDelaySeconds + sectionStaggerSeconds * position
    : 0;
  const revealStyle: CSSProperties & Record<`--reveal-${string}`, string> = {
    '--reveal-offset': `${String(revealOffsetPixels[part])}px`,
    '--reveal-delay': `${String(delaySeconds)}s`,
  };

  return useRender({
    defaultTagName: 'div',
    props: mergeProps<'div'>(
      { className: cn('reveal', className), style: revealStyle },
      props,
    ),
    render,
  });
}

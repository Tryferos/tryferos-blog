import * as m from 'motion/react-m';
import type { ComponentProps } from 'react';

import { socialIconSpring } from '@/data/motion.tokens';

type Props = ComponentProps<typeof m.svg> & { isActive: boolean };

export function SocialIconSvg({ isActive, ...props }: Props) {
  return (
    <m.svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-5 overflow-visible"
      initial={false}
      animate={isActive ? 'hover' : 'rest'}
      transition={socialIconSpring}
      {...props}
    />
  );
}

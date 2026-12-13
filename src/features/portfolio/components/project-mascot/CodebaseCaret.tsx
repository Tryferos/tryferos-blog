import { useReducedMotion } from 'motion/react';
import * as m from 'motion/react-m';

import { mascotGeometry } from '../../data/project-mascot.geometry';
import { mascotMotion } from '@/data/motion.tokens';

export function CodebaseCaret() {
  const isReduced = useReducedMotion() ?? false;
  const blink = { opacity: [...mascotMotion.caretOpacity] };

  return (
    <m.rect
      {...mascotGeometry.caret}
      animate={isReduced ? undefined : blink}
      transition={mascotMotion.caretBlink}
      className="fill-foreground"
    />
  );
}

'use client';

import NumberFlow from '@number-flow/react';
import { IconHeartFilled } from '@tabler/icons-react';
import { motion, useAnimate } from 'motion/react';
import { useEffect } from 'react';

import {
  heartBounceSpring,
  heartPillExit,
  heartPillHidden,
  heartPopSpring,
  heartScoreBumpScale,
} from '@/data/motion.tokens';

type Props = { total: number };

export function HeartScorePill({ total }: Props) {
  const [scope, animate] = useAnimate<HTMLSpanElement>();

  useEffect(() => {
    const hasHearts = total > 0;
    if (hasHearts) {
      void animate(
        scope.current,
        { scale: [heartScoreBumpScale, 1] },
        heartBounceSpring,
      );
    }
  }, [total, animate, scope]);

  return (
    <motion.span
      initial={heartPillHidden}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={heartPillExit}
      transition={heartPopSpring}
      className="flex"
    >
      <span
        ref={scope}
        className="flex items-center gap-1 rounded-full bg-background/90 px-2.5 py-1 text-sm font-bold text-foreground tabular-nums shadow-md ring-1 ring-border backdrop-blur-md"
      >
        <IconHeartFilled aria-hidden className="size-3.5 text-heart" />
        <NumberFlow value={total} />
      </span>
    </motion.span>
  );
}

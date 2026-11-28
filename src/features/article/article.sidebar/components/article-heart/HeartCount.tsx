'use client';

import NumberFlow from '@number-flow/react';
import { useAnimate } from 'motion/react';
import { useEffect } from 'react';

import { heartBounceSpring, heartScoreBumpScale } from '@/data/motion.tokens';

type Props = { total: number };

export function HeartCount({ total }: Props) {
  const [scope, animate] = useAnimate<HTMLSpanElement>();

  const isSingular = total === 1;
  const unit = isSingular ? ' tap' : ' taps';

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
    <span
      ref={scope}
      aria-hidden
      className="text-sm text-muted-foreground tabular-nums"
    >
      <NumberFlow value={total} suffix={unit} />
    </span>
  );
}

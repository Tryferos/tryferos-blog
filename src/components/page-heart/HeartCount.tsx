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
    void animate(scope.current, bumpOf(total), heartBounceSpring);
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

function bumpOf(total: number) {
  const hasHearts = total > 0;
  return { scale: [hasHearts ? heartScoreBumpScale : 1, 1] };
}

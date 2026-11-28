'use client';

import NumberFlow from '@number-flow/react';
import { AnimatePresence, motion, useAnimate } from 'motion/react';
import { useEffect } from 'react';
import { createPortal } from 'react-dom';

import type { TapCombo } from '../../hooks/useTapCombo';
import { Badge } from '@/components/ui/Badge';
import { tapComboBadge } from '@/data/motion.tokens';

type Props = { combo: TapCombo | undefined };

export function TapComboBadge({ combo }: Props) {
  const [scope, animate] = useAnimate<HTMLSpanElement>();
  const count = combo?.count ?? 0;

  useEffect(() => {
    const isStacking = count > 1;
    if (isStacking) {
      void animate(
        scope.current,
        { scale: [tapComboBadge.bumpScale, 1] },
        tapComboBadge.bump,
      );
    }
  }, [count, animate, scope]);

  return createPortal(
    <AnimatePresence>
      {combo && (
        <motion.span
          key={combo.id}
          aria-hidden
          initial={{
            x: combo.pageX,
            y: combo.pageY,
            opacity: 0,
            scale: tapComboBadge.startScale,
          }}
          animate={{ x: combo.pageX, y: combo.pageY, opacity: 1, scale: 1 }}
          exit={{
            y: combo.pageY - tapComboBadge.rise,
            opacity: 0,
            transition: tapComboBadge.exit,
          }}
          transition={tapComboBadge.follow}
          className="pointer-events-none absolute top-0 left-0 z-50"
        >
          <span ref={scope} className="block -translate-1/2">
            <Badge variant="white">
              <NumberFlow value={combo.count} prefix="+" />
            </Badge>
          </span>
        </motion.span>
      )}
    </AnimatePresence>,
    document.body,
  );
}

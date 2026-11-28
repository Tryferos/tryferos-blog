'use client';

import NumberFlow from '@number-flow/react';
import { AnimatePresence, motion, useAnimate } from 'motion/react';
import { useEffect } from 'react';
import { createPortal } from 'react-dom';

import type { TapCombo } from '../../hooks/useTapCombo';
import {
  tapComboCursorGap,
  tapComboFirstShownCount,
} from '@/data/illustration-membrane.config';
import { tapComboTooltip } from '@/data/motion.tokens';

type Props = { combo: TapCombo | undefined };

export function TapComboTooltip({ combo }: Props) {
  const [scope, animate] = useAnimate<HTMLSpanElement>();
  const count = combo?.count ?? 0;
  const isShown = count >= tapComboFirstShownCount;
  const anchorY = (combo?.pageY ?? 0) - tapComboCursorGap;

  useEffect(() => {
    const isStacking = count > tapComboFirstShownCount;
    if (isStacking) {
      void animate(
        scope.current,
        { scale: [tapComboTooltip.bumpScale, 1] },
        tapComboTooltip.bump,
      );
    }
  }, [count, animate, scope]);

  return createPortal(
    <AnimatePresence>
      {combo && isShown && (
        <motion.span
          key={combo.id}
          aria-hidden
          initial={{
            x: combo.pageX,
            y: anchorY,
            opacity: 0,
            scale: tapComboTooltip.startScale,
          }}
          animate={{ x: combo.pageX, y: anchorY, opacity: 1, scale: 1 }}
          exit={{
            y: anchorY - tapComboTooltip.rise,
            opacity: 0,
            transition: tapComboTooltip.exit,
          }}
          transition={tapComboTooltip.follow}
          className="pointer-events-none absolute top-0 left-0 z-50"
        >
          <span
            ref={scope}
            className="relative block origin-bottom -translate-x-1/2 -translate-y-full rounded-md bg-foreground px-3 py-1.5 text-xs font-bold text-background tabular-nums"
          >
            <NumberFlow value={combo.count} prefix="+" />
            <span className="absolute top-full left-1/2 size-2.5 -translate-1/2 rotate-45 rounded-xs bg-foreground" />
          </span>
        </motion.span>
      )}
    </AnimatePresence>,
    document.body,
  );
}

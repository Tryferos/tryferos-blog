'use client';

import NumberFlow from '@number-flow/react';
import { AnimatePresence, motion, useAnimate } from 'motion/react';
import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { tapComboCursorGap } from '../data/illustration-membrane.config';
import { tapComboTooltip } from '@/data/motion.tokens';
import type { TapCombo } from '../types/use-tap-combo.types';

const firstShownCount = 2;

type Props = { combo: TapCombo | undefined };

export function TapComboTooltip({ combo }: Props) {
  const count = combo?.count ?? 0;
  const isShown = count >= firstShownCount;
  const anchorY = (combo?.pageY ?? 0) - tapComboCursorGap;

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
          <ComboBubble count={combo.count} />
        </motion.span>
      )}
    </AnimatePresence>,
    document.body,
  );
}

type ComboBubbleProps = { count: number };

function ComboBubble({ count }: ComboBubbleProps) {
  const [scope, animate] = useAnimate<HTMLSpanElement>();

  useEffect(() => {
    void animate(scope.current, bumpOf(count), tapComboTooltip.bump);
  }, [count, animate, scope]);

  return (
    <span
      ref={scope}
      className="relative block origin-bottom -translate-x-1/2 -translate-y-full rounded-md bg-foreground px-3 py-1.5 text-xs font-bold text-background tabular-nums"
    >
      <NumberFlow value={count} prefix="+" />
      <span className="absolute top-full left-1/2 size-2.5 -translate-1/2 rotate-45 rounded-xs bg-foreground" />
    </span>
  );
}

function bumpOf(count: number) {
  const isStacking = count > firstShownCount;
  return { scale: [isStacking ? tapComboTooltip.bumpScale : 1, 1] };
}

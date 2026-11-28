'use client';

import { motion } from 'motion/react';
import { createPortal } from 'react-dom';

import type { ComboFloater } from '../../hooks/useTapCombo';
import { Badge } from '@/components/ui/Badge';
import { tapComboFloater } from '@/data/motion.tokens';

type Props = {
  floaters: ComboFloater[];
  onFloaterDone: (id: number) => void;
};

export function TapComboFloaters({ floaters, onFloaterDone }: Props) {
  return createPortal(
    floaters.map(floater => (
      <motion.span
        key={floater.id}
        aria-hidden
        initial={{
          x: floater.pageX,
          y: floater.pageY,
          opacity: 0,
          scale: tapComboFloater.startScale,
        }}
        animate={{
          y: floater.pageY - tapComboFloater.rise,
          opacity: [0, 1, 1, 0],
          scale: 1,
        }}
        transition={tapComboFloater.transition}
        onAnimationComplete={() => {
          onFloaterDone(floater.id);
        }}
        className="pointer-events-none absolute top-0 left-0 z-50"
      >
        <Badge variant="white" className="-translate-1/2">
          +{floater.count}
        </Badge>
      </motion.span>
    )),
    document.body,
  );
}

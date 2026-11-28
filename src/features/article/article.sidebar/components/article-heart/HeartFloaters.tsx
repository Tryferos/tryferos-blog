'use client';

import { motion } from 'motion/react';

import type { Floater } from '../../lib/article-heart/heart-floater';
import { heartFloater } from '@/data/motion.tokens';

type Props = {
  floaters: Floater[];
  onFloaterDone: (id: number) => void;
};

export function HeartFloaters({ floaters, onFloaterDone }: Props) {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 flex justify-center"
    >
      {floaters.map(floater => (
        <motion.span
          key={floater.id}
          initial={{
            x: floater.x,
            y: 0,
            opacity: 0,
            scale: heartFloater.startScale,
          }}
          animate={{
            y: -heartFloater.rise,
            opacity: [0, 1, 1, 0],
            scale: 1,
          }}
          transition={heartFloater.transition}
          onAnimationComplete={() => {
            onFloaterDone(floater.id);
          }}
          className="absolute text-sm font-bold text-heart"
        >
          +1
        </motion.span>
      ))}
    </span>
  );
}

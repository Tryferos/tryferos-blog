'use client';

import { AnimatePresence, motion } from 'motion/react';

import type { Floater } from './heart-floater';
import { HeartScorePill } from './HeartScorePill';
import { heartFloater } from '@/data/motion.tokens';

type Props = {
  total: number;
  isShown: boolean;
  floaters: Floater[];
  onFloaterDone: (id: number) => void;
};

export function HeartScore({ total, isShown, floaters, onFloaterDone }: Props) {
  return (
    <>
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
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-full mt-2 flex justify-center"
      >
        <AnimatePresence>
          {isShown && <HeartScorePill total={total} />}
        </AnimatePresence>
      </span>
    </>
  );
}

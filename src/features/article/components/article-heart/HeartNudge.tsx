'use client';

import { AnimatePresence, motion } from 'motion/react';

import {
  heartBubbleExit,
  heartBubbleHidden,
  heartPopSpring,
} from '@/data/motion.tokens';

type Props = { isShown: boolean };

export function HeartNudge({ isShown }: Props) {
  return (
    <span className="pointer-events-none absolute top-1/2 right-full mr-3 -translate-y-1/2">
      <AnimatePresence>
        {isShown && (
          <motion.output
            initial={heartBubbleHidden}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={heartBubbleExit}
            transition={heartPopSpring}
            className="relative flex w-max origin-right rounded-2xl bg-background px-3 py-1.5 text-sm font-semibold text-foreground shadow-md ring-1 ring-border"
          >
            <span
              aria-hidden
              className="absolute top-1/2 -right-1 size-2 -translate-y-1/2 rotate-45 bg-background"
            />
            Liked it? Tap me
          </motion.output>
        )}
      </AnimatePresence>
    </span>
  );
}

'use client';

import { AnimatePresence } from 'motion/react';
import * as m from 'motion/react-m';

import { Bubble } from '@/components/ui/Bubble';
import {
  connectBubbleExit,
  connectBubbleHidden,
  connectBubbleShown,
  heartPopSpring,
} from '@/data/motion.tokens';
import { useConnectNudge } from '../hooks/useConnectNudge';

export function ConnectBubble() {
  const isShown = useConnectNudge();

  return (
    <AnimatePresence>
      {isShown && (
        <m.div
          initial={connectBubbleHidden}
          animate={connectBubbleShown}
          exit={connectBubbleExit}
          transition={heartPopSpring}
          className="origin-right"
        >
          <Bubble aria-hidden className="max-w-none">
            <Bubble.Content
              size="sm"
              className="relative w-max overflow-visible"
            >
              Let’s Connect!
              <span className="absolute top-1/2 -right-1.5 size-3 -translate-y-1/2 rotate-45 rounded-xs bg-primary" />
            </Bubble.Content>
          </Bubble>
        </m.div>
      )}
    </AnimatePresence>
  );
}

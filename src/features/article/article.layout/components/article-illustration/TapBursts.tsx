'use client';

import { motion } from 'motion/react';
import { createPortal } from 'react-dom';

import type { TapBurst } from '../../lib/tap-burst';
import { tapParticle } from '@/data/motion.tokens';
import { cn } from '@/lib/utils';

type Props = { bursts: TapBurst[]; onBurstDone: (id: number) => void };

export function TapBursts({ bursts, onBurstDone }: Props) {
  return createPortal(
    bursts.map(burst => {
      const longest = Math.max(
        ...burst.particles.map(({ duration }) => duration),
      );
      return (
        <motion.span
          key={burst.id}
          aria-hidden
          initial={{ x: burst.pageX, y: burst.pageY }}
          className="pointer-events-none absolute top-0 left-0 z-40"
        >
          {burst.particles.map(particle => {
            const isLast = particle.duration === longest;
            return (
              <motion.span
                key={particle.id}
                initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                animate={{
                  x: particle.xs,
                  y: particle.ys,
                  scale: [0, particle.scale, particle.scale, 0],
                  opacity: [1, 1, 1, 0],
                }}
                transition={{
                  duration: particle.duration,
                  ease: tapParticle.ease,
                }}
                onAnimationComplete={
                  isLast
                    ? () => {
                        onBurstDone(burst.id);
                      }
                    : undefined
                }
                className={cn(
                  'absolute size-1.5 -translate-1/2 rounded-full',
                  particle.tone,
                )}
              />
            );
          })}
        </motion.span>
      );
    }),
    document.body,
  );
}

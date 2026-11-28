'use client';

import { motion } from 'motion/react';
import { createPortal } from 'react-dom';

import type { TapBurst } from '../../lib/tap-burst';
import { tapParticle } from '@/data/motion.tokens';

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
                  scale: particle.scale,
                  opacity: 0,
                }}
                transition={{
                  duration: particle.duration,
                  ease: tapParticle.ease,
                  opacity: {
                    duration: particle.duration,
                    ease: tapParticle.fadeEase,
                  },
                }}
                onAnimationComplete={
                  isLast
                    ? () => {
                        onBurstDone(burst.id);
                      }
                    : undefined
                }
                className="absolute -translate-1/2 text-lg leading-none"
              >
                {particle.emoji}
              </motion.span>
            );
          })}
        </motion.span>
      );
    }),
    document.body,
  );
}

'use client';

import { motion } from 'motion/react';

import type { Burst } from '../../lib/article-heart/heart-burst';
import {
  heartFlash,
  heartParticleScale,
  heartParticleTransition,
  heartRing,
} from '@/data/motion.tokens';
import { cn } from '@/lib/utils';

type Props = { burst: Burst; onDone: () => void };

export function HeartBurst({ burst, onDone }: Props) {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-0 flex items-center justify-center"
    >
      <motion.span
        initial={{ scale: heartFlash.from, opacity: heartFlash.opacity }}
        animate={{ scale: heartFlash.to, opacity: 0 }}
        transition={heartFlash.transition}
        className="absolute size-14 rounded-full bg-heart"
      />
      <motion.span
        initial={{ scale: heartRing.from, opacity: 1 }}
        animate={{ scale: heartRing.to, opacity: 0 }}
        transition={heartRing.transition}
        onAnimationComplete={onDone}
        className="absolute size-14 rounded-full border-2 border-heart"
      />
      {burst.particles.map(particle => (
        <motion.span
          key={particle.id}
          initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
          animate={{
            x: particle.x,
            y: particle.y,
            scale: [
              0,
              particle.scale * heartParticleScale.overshoot,
              particle.scale,
              0,
            ],
            opacity: [1, 1, 1, 0],
          }}
          transition={{
            ...heartParticleTransition,
            duration: particle.duration,
          }}
          className={cn('absolute size-2.5 rounded-full', particle.tone)}
        />
      ))}
    </span>
  );
}

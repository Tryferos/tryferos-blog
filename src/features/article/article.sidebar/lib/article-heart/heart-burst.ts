import { randomFraction } from './heart-random';
import {
  heartParticleDistance,
  heartParticleScale,
  heartParticleSeconds,
} from '@/data/motion.tokens';
import type { Burst, Particle } from '../../types/heart-burst.types';

const halfTurns = 2;

const particles = {
  count: 16,
  tones: ['bg-heart', 'bg-ink-red', 'bg-heart/60'],
  angleJitter: 0.7,
  fullTurn: Math.PI * halfTurns,
  centeredOffset: 0.5,
};

let nextBurstId = 0;

export function createBurst(): Burst {
  return {
    id: nextBurstId++,
    particles: Array.from({ length: particles.count }, (_, id) =>
      createParticle(id),
    ),
  };
}

function createParticle(id: number): Particle {
  const jitter =
    (randomFraction() - particles.centeredOffset) * particles.angleJitter;
  const angle = (id / particles.count) * particles.fullTurn + jitter;
  const distance =
    heartParticleDistance.min + randomFraction() * heartParticleDistance.spread;
  const toneIndex = Math.floor(randomFraction() * particles.tones.length);
  return {
    id,
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance,
    scale:
      heartParticleScale.min + randomFraction() * heartParticleScale.spread,
    tone: particles.tones[toneIndex] ?? 'bg-heart',
    duration:
      heartParticleSeconds.min + randomFraction() * heartParticleSeconds.spread,
  };
}

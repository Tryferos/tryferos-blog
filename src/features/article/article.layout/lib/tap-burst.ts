import type { MembraneTap } from './membrane';
import { tapBurstTones } from '@/data/illustration-membrane.config';
import { tapParticle } from '@/data/motion.tokens';
import { randomFraction } from '@/lib/random-fraction';

const halfTurns = 2;
const fullTurn = Math.PI * halfTurns;
const centeredOffset = 0.5;

type Particle = {
  id: number;
  xs: number[];
  ys: number[];
  scale: number;
  tone: string;
  duration: number;
};

export type TapBurst = MembraneTap & { id: number; particles: Particle[] };

let nextBurstId = 0;

const between = ({ min, spread }: { min: number; spread: number }) =>
  min + randomFraction() * spread;

const spiral = (angle: number, distance: number, sweep: number) => {
  const steps = Array.from(
    { length: tapParticle.steps + 1 },
    (_, step) => step / tapParticle.steps,
  );
  const points = steps.map(progress => {
    const turned = angle + sweep * progress;
    const radius = distance * Math.sqrt(progress);
    return { x: Math.cos(turned) * radius, y: Math.sin(turned) * radius };
  });
  return { xs: points.map(({ x }) => x), ys: points.map(({ y }) => y) };
};

function createParticle(id: number): Particle {
  const jitter = randomFraction() - centeredOffset;
  const angle = ((id + jitter) / tapParticle.count) * fullTurn;
  const isClockwise = randomFraction() < centeredOffset;
  const direction = isClockwise ? 1 : -1;
  const sweep = direction * between(tapParticle.turns) * fullTurn;
  const toneIndex = Math.floor(randomFraction() * tapBurstTones.length);
  return {
    id,
    ...spiral(angle, between(tapParticle.distance), sweep),
    scale: between(tapParticle.scale),
    tone: tapBurstTones[toneIndex] ?? 'bg-foreground',
    duration: between(tapParticle.seconds),
  };
}

export function createTapBurst(origin: MembraneTap): TapBurst {
  return {
    ...origin,
    id: nextBurstId++,
    particles: Array.from({ length: tapParticle.count }, (_, id) =>
      createParticle(id),
    ),
  };
}

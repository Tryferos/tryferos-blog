import type { AnimationSequence } from 'motion/react';

import { confettiMotion } from '@/data/motion.tokens';
import type { SceneDevice } from '@/types/reward-scene.types';

const { pieces, fadeInSeconds } = confettiMotion;
const half = 0.5;
const flipPair = 2;
const laneSalt = 0;
const fallSalt = 1;
const delaySalt = 2;
const durationSalt = 3;
const spinSalt = 4;

export const confettiPieces = Array.from(
  { length: pieces },
  (_, index) => index,
);

function cqw(value: number) {
  return `${String(value)}cqw`;
}

function scatter(index: number, salt: number) {
  const value = (index + salt) * confettiMotion.goldenRatio * (salt + 1);
  return value - Math.floor(value);
}

function alternate(length: number) {
  return Array.from({ length }, (_, index) =>
    index % flipPair === 0 ? 1 : -1,
  );
}

function piece(
  index: number,
  device: SceneDevice,
  at: number,
): AnimationSequence {
  const lane =
    ((index + scatter(index, laneSalt)) / pieces) *
    confettiMotion.widthCqw[device];
  const fall =
    confettiMotion.fallCqw[device] * (half + half * scatter(index, fallSalt));
  const sway = confettiMotion.swayCqw * (index % flipPair === 0 ? 1 : -1);
  const start = at + scatter(index, delaySalt) * confettiMotion.delaySpread;
  const duration =
    confettiMotion.duration +
    scatter(index, durationSalt) * confettiMotion.durationSpread;
  const spin = confettiMotion.spinDegrees * (scatter(index, spinSalt) - half);
  const selector = `[data-confetti='${String(index)}']`;
  return [
    [selector, { opacity: [0, 1] }, { at: start, duration: fadeInSeconds }],
    [
      selector,
      {
        x: [
          cqw(lane),
          cqw(lane + sway),
          cqw(lane - sway),
          cqw(lane + sway * half),
        ],
        y: [cqw(0), cqw(fall)],
        rotate: [0, spin],
        scaleX: alternate(confettiMotion.flips * flipPair + 1),
      },
      {
        at: start,
        duration,
        ease: 'linear',
        x: { duration, ease: 'easeInOut' },
      },
    ],
    [
      selector,
      { opacity: [1, 0] },
      {
        at: start + fadeInSeconds,
        duration: duration - fadeInSeconds,
        ease: 'easeIn',
      },
    ],
  ];
}

export function confettiBurst(
  device: SceneDevice,
  at: number,
): AnimationSequence {
  return confettiPieces.flatMap(index => piece(index, device, at));
}

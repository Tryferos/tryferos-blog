import type { AnimationSequence } from 'motion/react';

import { confettiPopMotion } from '@/data/motion.tokens';
import type { SceneDevice } from '@/types/reward-scene.types';

const { pieces, duration, fadeFrom, jitterSteps } = confettiPopMotion;
const peak = 1 - fadeFrom;

export const confettiPopPieces = Array.from(
  { length: pieces },
  (_, index) => index,
);

function cqw(value: number) {
  return `${String(value)}cqw`;
}

function jitter(index: number) {
  return ((index % jitterSteps) + 1) / jitterSteps;
}

function piece(
  index: number,
  device: SceneDevice,
  at: number,
): AnimationSequence {
  const angle = (-Math.PI * (index + 1)) / (pieces + 1);
  const spread =
    Math.cos(angle) * confettiPopMotion.spreadCqw[device] * jitter(index);
  const rise =
    Math.sin(angle) * confettiPopMotion.riseCqw[device] * jitter(index + 1);
  const direction = index % jitterSteps === 0 ? -1 : 1;
  const selector = `[data-confetti-pop='${String(index)}']`;
  return [
    [selector, { opacity: [0, 1] }, { at, duration: 0 }],
    [
      selector,
      {
        x: [cqw(0), cqw(spread), cqw(spread * confettiPopMotion.drift)],
        y: [cqw(0), cqw(rise), cqw(confettiPopMotion.fallCqw[device])],
        rotate: [0, confettiPopMotion.spinDegrees * direction],
      },
      { at, duration, times: [0, peak, 1], ease: ['easeOut', 'easeIn'] },
    ],
    [
      selector,
      { opacity: [1, 0] },
      { at: at + duration * fadeFrom, duration: duration * (1 - fadeFrom) },
    ],
  ];
}

export function confettiPop(
  device: SceneDevice,
  at: number,
): AnimationSequence {
  return confettiPopPieces.flatMap(index => piece(index, device, at));
}

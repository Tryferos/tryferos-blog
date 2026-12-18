import { animateValue } from 'motion/react';

import { dialInertia, dialTickStaggerMilliseconds } from '@/data/motion.tokens';
import { playSound } from '@/lib/sounds';

import {
  dialFlick,
  fullTurnDegrees,
  halfTurnDegrees,
} from '../data/style-dial';
import type { DialSpin } from '../types/style-dial.types';

export function shortestTurn(degrees: number) {
  const isPastHalfClockwise = degrees > halfTurnDegrees;
  const isPastHalfCounterClockwise = degrees < -halfTurnDegrees;
  if (isPastHalfClockwise) return degrees - fullTurnDegrees;
  if (isPastHalfCounterClockwise) return degrees + fullTurnDegrees;
  return degrees;
}

export function playDialTicks(steps: number) {
  for (let step = 0; step < steps; step++)
    setTimeout(() => {
      playSound('dialTick');
    }, step * dialTickStaggerMilliseconds);
}

export function spinDial({
  from,
  velocity,
  snap,
  onUpdate,
  onComplete,
}: DialSpin) {
  let rotation = from;
  return animateValue<number>({
    type: 'inertia',
    keyframes: [from],
    velocity: velocity * dialFlick.millisecondsPerSecond,
    power: dialInertia.power,
    timeConstant: dialInertia.timeConstant,
    modifyTarget: snap,
    onUpdate: (latest: number) => {
      rotation = latest;
      onUpdate(latest);
    },
    onComplete: () => {
      onComplete(rotation);
    },
  });
}

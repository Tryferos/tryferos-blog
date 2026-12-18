import { animateValue } from 'motion/react';

import { dialInertia, dialTickStaggerMilliseconds } from '@/data/motion.tokens';
import { playSound } from '@/lib/sounds';

import {
  centerRatio,
  degreesPerRadian,
  dialDeadZonePixels,
  dialFlick,
  fullTurnDegrees,
  halfTurnDegrees,
} from '../data/style-dial';
import type { DialSpin, StyleDialState } from '../types/style-dial.types';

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

export function stepDegreesOf({ labels }: Pick<StyleDialState, 'labels'>) {
  return fullTurnDegrees / Math.max(1, labels.length);
}

export function restRotationOf(state: StyleDialState) {
  const target = state.value * stepDegreesOf(state);
  return (
    state.rotation + shortestTurn(target - (state.rotation % fullTurnDegrees))
  );
}

export function pointerAngle(el: HTMLElement, x: number, y: number) {
  const dial = el.getBoundingClientRect();
  const fromCenterX = x - (dial.left + dial.width * centerRatio);
  const fromCenterY = y - (dial.top + dial.height * centerRatio);
  const isInDeadZone =
    Math.hypot(fromCenterX, fromCenterY) < dialDeadZonePixels;
  if (isInDeadZone) return undefined;
  return Math.atan2(fromCenterX, -fromCenterY) * degreesPerRadian;
}

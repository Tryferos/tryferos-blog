import { eyeReach } from '../data/mascot.cast';
import type { Point } from '@/types/project-mascot.types';

const sides = 2;

const snapToStep = (value: number) =>
  Math.round(value * eyeReach.stepsPerUnit) / eyeReach.stepsPerUnit;

export function lookToward(viewer: DOMRect, target: Point): Point {
  const x = target.x - (viewer.left + viewer.right) / sides;
  const y = target.y - (viewer.top + viewer.bottom) / sides;
  const distance = Math.max(Math.hypot(x, y), eyeReach.pixelsToFullReach);
  return {
    x: snapToStep((x / distance) * eyeReach.x),
    y: snapToStep((y / distance) * eyeReach.y),
  };
}

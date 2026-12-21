import type { TargetAndTransition, Transition } from 'motion/react';

import {
  mascotFidget,
  mascotHop,
  mascotMorph,
  mascotShift,
} from '../data/project-mascot.motion';
import type { Pose } from '../types/project-mascot.types';

function framesOf(pose: Pose) {
  const isHop = 'crouch' in pose;
  if (isHop) {
    const { crouch, launch, peak, land, rest } = pose;
    return [null, crouch, launch, peak, land, rest];
  }
  const isFidget = 'out' in pose;
  if (isFidget) return [null, pose.out, pose.back, pose.rest];
  return pose.rest;
}

function transitionOf(pose: Pose): Transition {
  const isHop = 'crouch' in pose;
  if (isHop) return mascotHop;
  const isFidget = 'out' in pose;
  if (isFidget) return mascotFidget;
  const isOutline = typeof pose.rest === 'string';
  return isOutline ? mascotMorph : mascotShift;
}

export function poseTarget(
  poses: Record<string, Pose>,
  isStill: boolean,
): TargetAndTransition {
  const target: Record<string, unknown> = {};
  const transition: Record<string, Transition> = {};
  for (const [name, pose] of Object.entries(poses)) {
    const played = isStill ? { rest: pose.rest } : pose;
    target[name] = framesOf(played);
    transition[name] = transitionOf(played);
  }
  return { ...target, transition };
}

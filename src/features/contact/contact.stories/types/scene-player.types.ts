import type { AnimationScope, useAnimate } from 'motion/react';

import type { HelperGlance } from '../../types/letter-helper.types';

export type SceneSnapshot = {
  seconds: number;
  duration: number;
  speed: number;
  isPlaying: boolean;
  isAtEnd: boolean;
  glance: HelperGlance;
  phases: { name: string; start: number }[];
};

export type SceneMotion = {
  scope: AnimationScope<HTMLDivElement>;
  animate: ReturnType<typeof useAnimate>[1];
};

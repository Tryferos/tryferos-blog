import type {
  blanketEyes,
  blanketLaunch,
  blanketLegs,
  blanketPoses,
} from '@/data/blanket.poses';

export type BlanketStage = {
  width: number;
  height: number;
  icon: DOMRect;
  night: boolean;
};
export type BlanketPose = (typeof blanketPoses.down)[number];
export type LegKey = (typeof blanketLegs.down)[number];
export type EyeKey = (typeof blanketEyes.down)[number];
export type EyeSide = 'left' | 'right';
export type LaunchKey = (typeof blanketLaunch)[number];
export type BlanketBody = {
  x: number;
  y: number;
  grip: string;
  scale: number;
  size: number;
  tilt: number;
  reach: number;
  handScale: number;
  raise: number;
};

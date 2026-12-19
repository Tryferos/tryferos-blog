import type { blanketLegs, blanketPoses } from '@/data/blanket.poses';

export type BlanketStage = {
  width: number;
  height: number;
  icon: DOMRect;
  night: boolean;
};
export type BlanketPose = (typeof blanketPoses.down)[number];
export type LegKey = (typeof blanketLegs.down)[number];

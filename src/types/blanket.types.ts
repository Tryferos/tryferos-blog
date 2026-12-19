import type { blanketPoses } from '@/data/blanket.poses';

export type BlanketStage = {
  width: number;
  height: number;
  icon: DOMRect;
  night: boolean;
};
export type BlanketPose = (typeof blanketPoses.down)[number];

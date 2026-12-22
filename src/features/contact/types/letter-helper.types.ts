import type { helperArms } from '@/data/letter-helper.geometry';
import type { MascotMood, Point } from '@/types/project-mascot.types';

export type HelperGlance = { mood: MascotMood; lookAt: Point };

type ArmName = keyof typeof helperArms;

export type ArmMove = {
  from: ArmName;
  to: ArmName;
  at: number;
  duration: number;
};

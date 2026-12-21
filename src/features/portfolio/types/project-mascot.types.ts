import type { ComponentType } from 'react';

import type {
  mascotEvents,
  mascotMoods,
  mascotPhases,
  projectMascots,
} from '../data/project-mascot.config';

export type ProjectMascot =
  (typeof projectMascots)[keyof typeof projectMascots];
export type MascotMood = (typeof mascotMoods)[keyof typeof mascotMoods];
export type MascotPhase = (typeof mascotPhases)[keyof typeof mascotPhases];
export type MascotEvent = (typeof mascotEvents)[keyof typeof mascotEvents];
export type MascotPartProps = { mood: MascotMood };

export type Point = { x: number; y: number };
export type BracePose = { reach: number; drop: number };
export type ArmPose = {
  rootX: number;
  rootY: number;
  bendX: number;
  bendY: number;
  tipX: number;
  tipY: number;
};
export type Curve = { controls: Point[]; end: Point };
export type EyeShape = {
  halfWidth: number;
  halfHeight: number;
  lift: number;
  sag: number;
  stroke: number;
};
export type EyePair = { left: EyeShape; right: EyeShape };

type Held<Value> = { rest: Value };
type Fidget<Value> = { out: Value; back: Value; rest: Value };
type Hop<Value> = {
  crouch: Value;
  launch: Value;
  peak: Value;
  land: Value;
  rest: Value;
};
export type Pose<Value = number | string> =
  Held<Value> | Fidget<Value> | Hop<Value>;
export type MoodPoses<Performance> = Record<MascotMood, Performance>;
export type BodyPose = Record<
  'x' | 'y' | 'rotate' | 'scaleX' | 'scaleY',
  Pose<number>
>;
export type Gaze = Record<'x' | 'y', Pose<number>>;
export type MascotPartsByKind = Partial<
  Record<ProjectMascot, ComponentType<MascotPartProps>>
>;

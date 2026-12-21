import {
  armPoses,
  bookPoses,
  bracePoses,
  burrPoses,
  eyeShapes,
  octopusHeadPath,
  pinPath,
} from '@/data/project-mascot.geometry';
import {
  armPath,
  bookPath,
  bracePath,
  burrPath,
} from '@/lib/project-mascot-shapes';
import type {
  ArmPose,
  BodyPose,
  EyePair,
  EyeShape,
  Gaze,
  MoodPoses,
  Pose,
  ProjectMascot,
} from '@/types/project-mascot.types';

const still: BodyPose = {
  x: { rest: 0 },
  y: { rest: 0 },
  rotate: { rest: 0 },
  scaleX: { rest: 1 },
  scaleY: { rest: 1 },
};

const sharedBodyPoses: MoodPoses<BodyPose> = {
  excited: {
    ...still,
    y: { crouch: 0, launch: -7, peak: -8.5, land: 0, rest: 0 },
    scaleX: { crouch: 1.12, launch: 0.92, peak: 0.98, land: 1.1, rest: 1 },
    scaleY: { crouch: 0.82, launch: 1.12, peak: 1.02, land: 0.88, rest: 1 },
  },
  pressed: { ...still, scaleX: { rest: 1.12 }, scaleY: { rest: 0.82 } },
  held: { ...still, scaleX: { rest: 0.92 }, scaleY: { rest: 1.1 } },
  interested: {
    ...still,
    x: { rest: 0.6 },
    y: { rest: -0.8 },
    rotate: { rest: 5 },
  },
  idle: still,
  fidgeting: still,
  sleeping: { ...still, scaleX: { rest: 1.04 }, scaleY: { rest: 0.94 } },
};

export const bodyPoses: Record<ProjectMascot, MoodPoses<BodyPose>> = {
  codebase: {
    ...sharedBodyPoses,
    fidgeting: { ...still, rotate: { out: -4, back: 4, rest: 0 } },
  },
  vocabulary: sharedBodyPoses,
  skills: sharedBodyPoses,
  travel: {
    ...sharedBodyPoses,
    excited: {
      ...sharedBodyPoses.excited,
      y: { crouch: 0, launch: -11, peak: -13, land: 0, rest: 0 },
      scaleX: { crouch: 1.12, launch: 0.6, peak: -1, land: 1.1, rest: 1 },
    },
    fidgeting: { ...still, rotate: { out: -9, back: 7, rest: 0 } },
    sleeping: { ...sharedBodyPoses.sleeping, rotate: { rest: -12 } },
  },
  linter: {
    ...sharedBodyPoses,
    fidgeting: { ...still, rotate: { out: -14, back: 10, rest: 0 } },
  },
};

function heldOutline(path: string): MoodPoses<Pose<string>> {
  return {
    excited: { rest: path },
    pressed: { rest: path },
    held: { rest: path },
    interested: { rest: path },
    idle: { rest: path },
    fidgeting: { rest: path },
    sleeping: { rest: path },
  };
}

const brace = {
  rest: bracePath(bracePoses.rest),
  closed: bracePath(bracePoses.closed),
  open: bracePath(bracePoses.open),
  flung: bracePath(bracePoses.flung),
  drooped: bracePath(bracePoses.drooped),
};
const book = {
  rest: bookPath(bookPoses.rest),
  open: bookPath(bookPoses.open),
  raised: bookPath(bookPoses.raised),
  dropped: bookPath(bookPoses.dropped),
  drooped: bookPath(bookPoses.drooped),
};
const burr = {
  rest: burrPath(burrPoses.rest),
  bristled: burrPath(burrPoses.bristled),
  flat: burrPath(burrPoses.flat),
  smooth: burrPath(burrPoses.smooth),
};

export const outlinePoses: Record<ProjectMascot, MoodPoses<Pose<string>>> = {
  codebase: {
    excited: {
      crouch: brace.closed,
      launch: brace.flung,
      peak: brace.flung,
      land: brace.closed,
      rest: brace.open,
    },
    pressed: { rest: brace.closed },
    held: { rest: brace.flung },
    interested: { rest: brace.open },
    idle: { rest: brace.rest },
    fidgeting: { out: brace.open, back: brace.closed, rest: brace.rest },
    sleeping: { rest: brace.drooped },
  },
  vocabulary: {
    excited: {
      crouch: book.dropped,
      launch: book.raised,
      peak: book.dropped,
      land: book.raised,
      rest: book.open,
    },
    pressed: { rest: book.dropped },
    held: { rest: book.raised },
    interested: { rest: book.open },
    idle: { rest: book.rest },
    fidgeting: { out: book.open, back: book.drooped, rest: book.rest },
    sleeping: { rest: book.drooped },
  },
  skills: heldOutline(octopusHeadPath),
  travel: heldOutline(pinPath),
  linter: {
    excited: {
      crouch: burr.flat,
      launch: burr.bristled,
      peak: burr.smooth,
      land: burr.smooth,
      rest: burr.smooth,
    },
    pressed: { rest: burr.flat },
    held: { rest: burr.bristled },
    interested: { rest: burr.bristled },
    idle: { rest: burr.rest },
    fidgeting: { out: burr.bristled, back: burr.flat, rest: burr.rest },
    sleeping: { rest: burr.flat },
  },
};

function octopusArm(
  name: string,
  shapes: Record<keyof typeof armPoses.outer, ArmPose>,
  isMirrored: boolean,
) {
  const arm = (pose: keyof typeof shapes) => armPath(shapes[pose], isMirrored);
  const rest = arm('rest');
  const waved = arm('waved');
  const slumped = arm('slumped');
  const raised = arm('raised');
  const poses: MoodPoses<Pose<string>> = {
    excited: {
      crouch: slumped,
      launch: waved,
      peak: raised,
      land: waved,
      rest: raised,
    },
    pressed: { rest: slumped },
    held: { rest: waved },
    interested: { rest: arm('curled') },
    idle: { rest },
    fidgeting: isMirrored
      ? { out: rest, back: waved, rest }
      : { out: waved, back: rest, rest },
    sleeping: { rest: slumped },
  };
  return { name, poses };
}

export const octopusArms = [
  octopusArm('outer-left', armPoses.outer, false),
  octopusArm('inner-left', armPoses.inner, false),
  octopusArm('inner-right', armPoses.inner, true),
  octopusArm('outer-right', armPoses.outer, true),
];

export const ribbonSwing: MoodPoses<Pose<number>> = {
  excited: { crouch: 0, launch: 16, peak: -14, land: 10, rest: 0 },
  pressed: { rest: 0 },
  held: { rest: 0 },
  interested: { rest: -8 },
  idle: { rest: 0 },
  fidgeting: { out: 8, back: -6, rest: 0 },
  sleeping: { rest: 0 },
};

export const shadowScale: MoodPoses<Pose<number>> = {
  excited: { crouch: 1.1, launch: 0.6, peak: 0.45, land: 1.2, rest: 1 },
  pressed: { rest: 1.15 },
  held: { rest: 0.6 },
  interested: { rest: 0.9 },
  idle: { rest: 1 },
  fidgeting: { rest: 1 },
  sleeping: { rest: 1.05 },
};

export const gazePoses: MoodPoses<Gaze> = {
  excited: { x: { rest: 0 }, y: { rest: -0.5 } },
  pressed: { x: { rest: 0 }, y: { rest: 1 } },
  held: { x: { rest: 0 }, y: { rest: 1.4 } },
  interested: { x: { rest: 1.8 }, y: { rest: -0.8 } },
  idle: { x: { rest: 0 }, y: { rest: 0 } },
  fidgeting: {
    x: { out: -1.8, back: 1.8, rest: 0 },
    y: { out: -0.6, back: -0.6, rest: 0 },
  },
  sleeping: { x: { rest: 0 }, y: { rest: 1 } },
};

const bothEyes = (shape: EyeShape): EyePair => ({ left: shape, right: shape });
const sharedEyePairs: MoodPoses<EyePair> = {
  excited: bothEyes(eyeShapes.happy),
  pressed: bothEyes(eyeShapes.squeezed),
  held: bothEyes(eyeShapes.wide),
  interested: bothEyes(eyeShapes.wide),
  idle: bothEyes(eyeShapes.open),
  fidgeting: bothEyes(eyeShapes.open),
  sleeping: bothEyes(eyeShapes.asleep),
};
export const eyePairs: Record<ProjectMascot, MoodPoses<EyePair>> = {
  codebase: sharedEyePairs,
  vocabulary: sharedEyePairs,
  skills: sharedEyePairs,
  travel: sharedEyePairs,
  linter: {
    ...sharedEyePairs,
    interested: { left: eyeShapes.wide, right: eyeShapes.narrow },
  },
};

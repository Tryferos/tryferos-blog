import { blanketMotion as motion } from './motion.tokens';

const travel = 'cubic-bezier(0.45,0,0.55,1)';
const accelerate = 'cubic-bezier(0.45,0,0.7,0.7)';
const coast = 'cubic-bezier(0.3,0.27,0.5,1)';
const spring = 'cubic-bezier(0.22,1,0.36,1)';
const takeOff = 'cubic-bezier(0.45,0,0.75,0.6)';
const glide = 'cubic-bezier(0.25,0.4,0.55,1)';

const grab = {
  at: 0,
  easing: travel,
  pull: 0,
  slack: 0,
  size: 1,
  tilt: -6,
};
const brace = {
  at: 0.154,
  easing: travel,
  pull: 0.09,
  slack: 0.11,
  size: 0.87,
  tilt: 5,
};
const release = {
  at: 1,
  easing: travel,
  pull: 1.2,
  slack: 0,
  size: 1,
  tilt: -6,
};

export const blanketPoses = {
  down: [
    grab,
    brace,
    {
      at: 0.333,
      easing: accelerate,
      pull: 0.06,
      slack: 0.08,
      size: 1,
      tilt: -4,
    },
    {
      at: 0.692,
      easing: coast,
      pull: 0.64,
      slack: 0.29,
      size: 1.08,
      tilt: 4,
    },
    release,
  ],
  up: [
    grab,
    brace,
    {
      at: 0.282,
      easing: travel,
      pull: 0.06,
      slack: 0.08,
      size: 1,
      tilt: -9,
    },
    {
      at: 0.41,
      easing: travel,
      pull: 0.17,
      slack: 0.2,
      size: 0.82,
      tilt: 8,
    },
    {
      at: 0.513,
      easing: accelerate,
      pull: 0.11,
      slack: 0.15,
      size: 0.94,
      tilt: -5,
    },
    {
      at: 0.769,
      easing: coast,
      pull: 0.66,
      slack: 0.37,
      size: 1.12,
      tilt: 6,
    },
    release,
  ],
  grab,
};

const perch = {
  travel: 0,
  lift: 0,
  grow: 1.9,
  tilt: 0,
  size: 1,
  reach: 0.8,
  raise: 0.25,
  easing: travel,
};

export const blanketLaunch = [
  { ...perch, at: 0, grow: 1, reach: 0, raise: 0 },
  {
    ...perch,
    at: 0.11,
    lift: -motion.crouch,
    grow: 1.55,
    size: 0.78,
    tilt: 6,
    reach: 0.48,
    raise: -0.24,
    easing: spring,
  },
  { ...perch, at: 0.28, lift: motion.hop, size: 1.06, tilt: -7, raise: 0.33 },
  { ...perch, at: 0.39, lift: motion.hop, tilt: -4 },
  {
    ...perch,
    at: 0.51,
    lift: -motion.crouch,
    size: 0.82,
    tilt: 8,
    raise: -0.17,
    easing: takeOff,
  },
  {
    ...perch,
    at: 0.655,
    travel: 0.25,
    tilt: -10,
    reach: 1,
    raise: 0.2,
    easing: 'cubic-bezier(0.33,0.31,0.67,0.69)',
  },
  {
    ...perch,
    at: 0.72,
    travel: 0.5,
    size: 1.06,
    tilt: -14,
    reach: 1.1,
    raise: 0.36,
    easing: 'cubic-bezier(0.33,0.31,0.67,0.69)',
  },
  {
    ...perch,
    at: 0.785,
    travel: 0.75,
    tilt: -10,
    reach: 1.05,
    raise: 0.65,
    easing: glide,
  },
  { ...perch, at: 0.93, travel: 1, size: 0.89, tilt: 3, reach: 1, raise: 0.89 },
];

const launchLegs = [
  { at: 0, left: 0, right: 0, size: 0 },
  { at: 0.14, left: 12, right: -12, size: 0.75 },
  { at: 0.33, left: 32, right: -26, size: 1.1 },
  { at: 0.51, left: 8, right: -8, size: 0.8 },
  { at: 0.72, left: -22, right: -38, size: 1 },
  { at: 0.93, left: 10, right: -10, size: 1 },
];

export const blanketLegs = {
  launch: launchLegs,
  down: [
    { at: 0, left: 10, right: -10, size: 1 },
    { at: 0.09, left: 30, right: -6, size: 1 },
    { at: 0.154, left: -4, right: -28, size: 1 },
    { at: 0.218, left: 26, right: 8, size: 1 },
    { at: 0.282, left: 2, right: -24, size: 1 },
    { at: 0.359, left: 8, right: -8, size: 1 },
    { at: 0.538, left: -10, right: 10, size: 0.9 },
    { at: 0.744, left: 18, right: -18, size: 1.05 },
    { at: 1, left: 4, right: -4, size: 1 },
  ],
  up: [
    { at: 0, left: 10, right: -10, size: 1 },
    { at: 0.128, left: 20, right: -20, size: 1.1 },
    { at: 0.179, left: 18, right: -23, size: 1.1 },
    { at: 0.282, left: 7, right: -7, size: 1 },
    { at: 0.359, left: 23, right: -19, size: 1.1 },
    { at: 0.385, left: 19, right: -24, size: 1.1 },
    { at: 0.423, left: 24, right: -20, size: 1.1 },
    { at: 0.487, left: -13, right: 25, size: 1 },
    { at: 0.564, left: 20, right: -4, size: 1 },
    { at: 0.641, left: 10, right: -10, size: 0.9 },
    { at: 1, left: -16, right: 16, size: 1.1 },
  ],
};

export const openEye =
  'M-2 0C-2 -1.93 -1.1 -3.5 0 -3.5C1.1 -3.5 2 -1.93 2 0C2 1.93 1.1 3.5 0 3.5C-1.1 3.5 -2 1.93 -2 0Z';
const closedEye =
  'M-3 0C-3 -0.8 -2 -1 0 -1C2 -1 3 -0.8 3 0C3 0.8 2 1 0 1C-2 1 -3 0.8 -3 0Z';
const happyEye =
  'M-3.5 0.6C-2.9 -1.3 -1.6 -2.5 0 -2.5C1.6 -2.5 2.9 -1.3 3.5 0.6C3.9 2.2 2.1 3 0 -0.3C-2.1 3 -3.9 2.2 -3.5 0.6Z';

const neutral = { angle: 0, shape: openEye, x: 0, look: 0, open: 1 };
const glance = {
  ...neutral,
  look: -motion.gaze,
  x: -motion.glance,
  open: 1.08,
};
const grabLook = { ...neutral, look: -motion.gaze, open: 1.08 };
const squint = {
  ...neutral,
  angle: motion.squintAngle,
  shape: closedEye,
  look: -motion.gaze,
};
const ahead = { ...neutral, look: motion.gaze };
const braceLook = [
  { ...grabLook, at: 0 },
  { ...grabLook, at: 0.065 },
  { ...squint, at: 0.135 },
  { ...squint, at: 0.19 },
];

export const blanketEyes = {
  launch: [
    { ...neutral, at: 0 },
    { ...neutral, at: 0.075, open: 1.17 },
    { ...neutral, at: 0.13, shape: closedEye },
    { ...neutral, at: 0.21, shape: happyEye },
    { ...neutral, at: 0.345, shape: happyEye },
    { ...neutral, at: 0.39, shape: closedEye },
    { ...glance, at: 0.48 },
    { ...glance, at: 0.69, open: 0.93 },
    { ...grabLook, at: 0.84 },
  ],
  down: [
    ...braceLook,
    { ...neutral, at: 0.28, open: 0.7 },
    { ...ahead, at: 0.36, open: 1.1 },
    { ...ahead, at: 0.63 },
    { ...neutral, at: 1 },
  ],
  up: [
    ...braceLook,
    { ...grabLook, at: 0.265, open: 0.82 },
    { ...grabLook, at: 0.335, open: 0.9 },
    { ...squint, at: 0.4 },
    { ...squint, at: 0.475 },
    { ...ahead, at: 0.56, open: 1.12 },
    { ...ahead, at: 0.77 },
    { ...neutral, at: 1 },
  ],
};

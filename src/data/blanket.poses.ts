const travel = 'cubic-bezier(0.45,0,0.55,1)';
const accelerate = 'cubic-bezier(0.45,0,0.7,0.7)';
const coast = 'cubic-bezier(0.3,0.27,0.5,1)';
const pop = 'cubic-bezier(0.34,1.56,0.64,1)';
const takeOff = 'cubic-bezier(0.6,0,0.9,0.5)';
const glide = 'cubic-bezier(0.1,0.5,0.3,1)';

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

const perch = { travel: 0, arc: 0, lift: 0, grow: 1.6, tilt: 0 };

export const blanketLaunch = [
  { ...perch, at: 0, easing: pop, grow: 1, size: 1 },
  {
    ...perch,
    at: 0.16,
    easing: travel,
    grow: 1.7,
    lift: 4,
    size: 1.12,
    tilt: -6,
  },
  { ...perch, at: 0.27, easing: travel, size: 0.86, tilt: 4 },
  { ...perch, at: 0.38, easing: travel, lift: 8, size: 1.1, tilt: -8 },
  { ...perch, at: 0.48, easing: travel, size: 0.84, tilt: 6 },
  { ...perch, at: 0.56, easing: travel, lift: 4, size: 1.06, tilt: -4 },
  { ...perch, at: 0.64, easing: takeOff, grow: 1.55, size: 0.78, tilt: 8 },
  {
    ...perch,
    at: 0.76,
    easing: glide,
    travel: 0.5,
    arc: 50,
    size: 1.08,
    tilt: -12,
  },
  { ...perch, at: 0.88, easing: travel, travel: 1, size: 0.8, tilt: 5 },
];

const launchLegs = [
  { at: 0, left: 0, right: 0, size: 0 },
  { at: 0.16, left: -18, right: 18, size: 1.1 },
  { at: 0.27, left: 8, right: -8, size: 1 },
  { at: 0.38, left: -24, right: 24, size: 1.1 },
  { at: 0.48, left: 6, right: -6, size: 0.95 },
  { at: 0.56, left: -16, right: 12, size: 1.05 },
  { at: 0.64, left: -14, right: 14, size: 0.7 },
  { at: 0.76, left: 24, right: -24, size: 0.75 },
  { at: 0.88, left: 10, right: -10, size: 1 },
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

const effort = { look: -1, left: 0.45, right: 0.36 };

export const blanketEyes = {
  launch: [
    { at: 0, x: 0, look: 0, left: 1, right: 1 },
    { at: 0.14, x: 0, look: 0, left: 1.3, right: 1.3 },
    { at: 0.5, x: 0, look: 0, left: 1.3, right: 1.3 },
    { at: 0.56, x: 0, look: -1.5, left: 1.25, right: 1.25 },
    { at: 0.64, x: 0, look: -1.5, left: 0.7, right: 0.7 },
    { at: 0.76, x: 0, look: -1.5, left: 0.7, right: 0.7 },
    { at: 0.9, x: 0, look: -1.5, left: 1.2, right: 1.2 },
  ],
  down: [
    { at: 0, x: 0, look: -1.5, left: 1.2, right: 1.2 },
    { ...effort, at: 0.09, x: 0 },
    { ...effort, at: 0.12, x: 0.3 },
    { ...effort, at: 0.15, x: -0.3 },
    { ...effort, at: 0.18, x: 0.3 },
    { ...effort, at: 0.21, x: -0.3 },
    { ...effort, at: 0.24, x: 0.3 },
    { ...effort, at: 0.27, x: -0.3 },
    { ...effort, at: 0.3, x: 0 },
    { ...effort, at: 0.36, x: 0 },
    { at: 0.5, x: 0, look: 1, left: 0.8, right: 0.8 },
    { at: 0.7, x: 0, look: 1, left: 1, right: 1 },
    { at: 1, x: 0, look: 0, left: 1, right: 1 },
  ],
  up: [
    { at: 0, x: 0, look: -1.5, left: 1.2, right: 1.2 },
    { ...effort, at: 0.09, x: 0 },
    { ...effort, at: 0.12, x: 0.3 },
    { ...effort, at: 0.15, x: -0.3 },
    { ...effort, at: 0.18, x: 0.3 },
    { ...effort, at: 0.21, x: -0.3 },
    { ...effort, at: 0.24, x: 0 },
    { ...effort, at: 0.38, x: 0 },
    { ...effort, at: 0.41, x: 0.45 },
    { ...effort, at: 0.44, x: -0.45 },
    { ...effort, at: 0.47, x: 0.45 },
    { ...effort, at: 0.5, x: -0.45 },
    { ...effort, at: 0.53, x: 0 },
    { ...effort, at: 0.58, x: 0 },
    { at: 0.7, x: 0, look: 1, left: 0.8, right: 0.8 },
    { at: 0.82, x: 0, look: 1, left: 1, right: 1 },
    { at: 1, x: 0, look: 0, left: 1, right: 1 },
  ],
};

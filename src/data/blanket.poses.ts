const travel = 'cubic-bezier(0.45,0,0.55,1)';
const accelerate = 'cubic-bezier(0.45,0,0.7,0.7)';
const coast = 'cubic-bezier(0.3,0.27,0.5,1)';

const peek = {
  easing: travel,
  at: 0,
  pull: 0,
  slack: 0,
  size: 1,
  tilt: 0,
};
const windUp = {
  ...peek,
  at: 0.08,
  size: 0.82,
  tilt: 9,
};
const grab = {
  at: 0.22,
  easing: travel,
  pull: 0,
  slack: 0,
  size: 1,
  tilt: -6,
};
const brace = {
  at: 0.34,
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
    peek,
    windUp,
    grab,
    brace,
    {
      at: 0.48,
      easing: accelerate,
      pull: 0.06,
      slack: 0.08,
      size: 1,
      tilt: -4,
    },
    {
      at: 0.76,
      easing: coast,
      pull: 0.64,
      slack: 0.29,
      size: 1.08,
      tilt: 4,
    },
    release,
  ],
  up: [
    peek,
    windUp,
    grab,
    brace,
    {
      at: 0.44,
      easing: travel,
      pull: 0.06,
      slack: 0.08,
      size: 1,
      tilt: -9,
    },
    {
      at: 0.54,
      easing: travel,
      pull: 0.17,
      slack: 0.2,
      size: 0.82,
      tilt: 8,
    },
    {
      at: 0.62,
      easing: accelerate,
      pull: 0.11,
      slack: 0.15,
      size: 0.94,
      tilt: -5,
    },
    {
      at: 0.82,
      easing: coast,
      pull: 0.66,
      slack: 0.37,
      size: 1.12,
      tilt: 6,
    },
    release,
  ],
  grip: grab.at,
};

const sprout = { at: 0, left: 0, right: 0, size: 0 };
const tuck = { at: 0.08, left: -14, right: 14, size: 0.7 };
const dangle = { at: 0.22, left: 10, right: -10, size: 1 };

export const blanketLegs = {
  down: [
    sprout,
    tuck,
    dangle,
    { at: 0.29, left: 30, right: -6, size: 1 },
    { at: 0.34, left: -4, right: -28, size: 1 },
    { at: 0.39, left: 26, right: 8, size: 1 },
    { at: 0.44, left: 2, right: -24, size: 1 },
    { at: 0.5, left: 8, right: -8, size: 1 },
    { at: 0.64, left: -10, right: 10, size: 0.9 },
    { at: 0.8, left: 18, right: -18, size: 1.05 },
    { at: 1, left: 4, right: -4, size: 1 },
  ],
  up: [
    sprout,
    tuck,
    dangle,
    { at: 0.32, left: 20, right: -20, size: 1.1 },
    { at: 0.36, left: 18, right: -23, size: 1.1 },
    { at: 0.44, left: 7, right: -7, size: 1 },
    { at: 0.5, left: 23, right: -19, size: 1.1 },
    { at: 0.52, left: 19, right: -24, size: 1.1 },
    { at: 0.55, left: 24, right: -20, size: 1.1 },
    { at: 0.6, left: -13, right: 25, size: 1 },
    { at: 0.66, left: 20, right: -4, size: 1 },
    { at: 0.72, left: 10, right: -10, size: 0.9 },
    { at: 1, left: -16, right: 16, size: 1.1 },
  ],
};

const glance = [
  { at: 0, x: 0, look: 0, left: 1, right: 1 },
  { at: 0.05, x: 0, look: -1.2, left: 1, right: 1 },
  { at: 0.09, x: 0, look: -1.2, left: 0.55, right: 0.55 },
  { at: 0.13, x: 0, look: -1.4, left: 0.55, right: 0.55 },
  { at: 0.19, x: 0, look: -1.5, left: 1.25, right: 1.25 },
  { at: 0.27, x: 0, look: -1.5, left: 1.2, right: 1.2 },
];

export const blanketEyes = {
  down: [
    ...glance,
    { at: 0.29, x: 0, look: -1, left: 0, right: 0.6 },
    { at: 0.305, x: 0, look: -1, left: 0, right: 0 },
    { at: 0.325, x: 0.5, look: -1, left: 0, right: 0 },
    { at: 0.345, x: -0.5, look: -1, left: 0, right: 0 },
    { at: 0.365, x: 0.5, look: -1, left: 0, right: 0 },
    { at: 0.38, x: 0, look: -1.5, left: 0, right: 0.45 },
    { at: 0.41, x: 0, look: -1.5, left: 0, right: 0.45 },
    { at: 0.425, x: -0.5, look: -1, left: 0, right: 0 },
    { at: 0.445, x: 0.5, look: -1, left: 0, right: 0 },
    { at: 0.47, x: 0, look: 1.2, left: 1.25, right: 1.25 },
    { at: 0.52, x: 0, look: 1.2, left: 1.1, right: 1.1 },
    { at: 0.68, x: 0, look: 1, left: 1.1, right: 1.1 },
    { at: 0.695, x: 0, look: 1, left: 0.1, right: 0.1 },
    { at: 0.72, x: 0, look: 1, left: 1.1, right: 1.1 },
    { at: 0.9, x: 0, look: 0.5, left: 1, right: 1 },
    { at: 1, x: 0, look: 0, left: 1, right: 1 },
  ],
  up: [
    ...glance,
    { at: 0.29, x: 0, look: -1, left: 0.6, right: 0 },
    { at: 0.305, x: 0, look: -1, left: 0, right: 0 },
    { at: 0.325, x: 0.4, look: -1, left: 0, right: 0 },
    { at: 0.345, x: -0.4, look: -1, left: 0, right: 0 },
    { at: 0.365, x: 0.4, look: -1, left: 0, right: 0 },
    { at: 0.385, x: -0.4, look: -1, left: 0, right: 0 },
    { at: 0.42, x: 0, look: 1, left: 1.2, right: 1.2 },
    { at: 0.46, x: 0, look: 1.4, left: 1.15, right: 1.15 },
    { at: 0.49, x: 0, look: -1.5, left: 0.55, right: 0.55 },
    { at: 0.51, x: 0, look: -1, left: 0, right: 0.55 },
    { at: 0.52, x: 0, look: -1, left: 0, right: 0 },
    { at: 0.535, x: 0.7, look: -1, left: 0, right: 0 },
    { at: 0.55, x: -0.7, look: -1, left: 0, right: 0 },
    { at: 0.565, x: 0.7, look: -1, left: 0, right: 0 },
    { at: 0.575, x: 0, look: -1.5, left: 0.4, right: 0 },
    { at: 0.595, x: 0, look: -1.5, left: 0.4, right: 0 },
    { at: 0.615, x: 0, look: 0, left: 0.5, right: 0.5 },
    { at: 0.64, x: 0, look: 1.5, left: 1.3, right: 1.3 },
    { at: 0.7, x: 0, look: 1.4, left: 1.15, right: 1.15 },
    { at: 0.78, x: 0, look: 1, left: 1.15, right: 1.15 },
    { at: 0.795, x: 0, look: 1, left: 0.1, right: 0.1 },
    { at: 0.815, x: 0, look: 1, left: 1.15, right: 1.15 },
    { at: 0.835, x: 0, look: 1, left: 0.1, right: 0.1 },
    { at: 0.855, x: 0, look: 1, left: 1.1, right: 1.1 },
    { at: 0.92, x: 0, look: 0.5, left: 1, right: 1 },
    { at: 1, x: 0, look: 0, left: 1, right: 1 },
  ],
};

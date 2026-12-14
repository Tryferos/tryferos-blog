export const mascotGeometry = {
  viewBox: '0 0 40 40',
  head: 'M13 6H27A9 9 0 0 1 36 15V29A9 9 0 0 1 27 38H13A9 9 0 0 1 4 29V15A9 9 0 0 1 13 6Z',
  shadeY: 33.8,
  shine: 'M8.5 16Q8.5 10.5 14 10',
  leftEyeX: 15,
  rightEyeX: 25,
  eyeY: 22,
  eyeRadiusX: 2,
  eyeRadiusY: 3.4,
  happyEyeHalfWidth: 3,
  happyEyeControlLift: 9,
  happyEyeBaseOffset: 1.5,
  strokeWidth: 2.2,
  knob: 'M35.5 17.5 A4.5 4.5 0 1 1 35.5 26.5 A4.5 4.5 0 1 1 35.5 17.5 Z',
  speechTail: 'M7.5 30 L3 40 L19 35 Z',
  handle: 'M14.5 9 V4.5 A2.5 2.5 0 0 1 17 2 H23 A2.5 2.5 0 0 1 25.5 4.5 V9',
  handleWidth: 3.2,
  rulerTickWidth: 2.4,
  rulerTickRadius: 1.2,
  rulerBaseY: 8,
  rulerTicks: [
    { x: 10, height: 6 },
    { x: 14.4, height: 4.2 },
    { x: 18.8, height: 6 },
    { x: 23.2, height: 4.2 },
    { x: 27.6, height: 6 },
  ],
  puzzleTab: 'M15 11V8Q18 7 16 4A4.6 4.6 0 1 1 24 4Q22 7 25 8V11Z',
  plus: 'M37 -4V7M31.5 1.5H42.5',
  checkBadge: { cx: 37, cy: 2, r: 5.5 },
  check: 'M34.4 2.2L36.3 4.1L39.6 0.4',
  bubble:
    'M29 -10H44A4 4 0 0 1 48 -6V-1A4 4 0 0 1 44 3H34L30.5 6V3A4 4 0 0 1 25 -1V-6A4 4 0 0 1 29 -10Z',
  bubbleText: { x: 36.5, y: -1.4, fontSize: 8 },
  planeTrail: 'M34 15Q40 12 40.5 2',
  plane: 'M37.5 -0.5L45.5 -4.5L42.5 4L41 1Z',
  shield:
    'M37 -4.5L43 -2.2V2.2C43 5.6 40.4 7.7 37 8.8C33.6 7.7 31 5.6 31 2.2V-2.2Z',
  shieldCheck: 'M34.4 2.2L36.2 4L39.8 0.2',
  shieldRingWidth: 1.3,
  shieldCheckWidth: 1.7,
};

const eyesRest = { x: 0, y: 0, left: 1, right: 1 };
const eyesExcited = { x: 0, y: -0.5, left: 1, right: 1 };
const eyeScale = {
  wide: 1.1,
  open: 1.05,
  sleepy: 0.85,
  linterWide: 1.2,
  squint: 0.5,
};
const gaze = {
  ahead: 1.5,
  far: 2,
  up: -1.5,
  slightUp: -0.5,
  linterUp: -1,
  down: 0.5,
};

const pressSquash = { wide: 1.1, flat: 0.86 };

export const mascotPoses = {
  eyes: {
    codebase: {
      idle: eyesRest,
      interested: {
        x: gaze.ahead,
        y: gaze.slightUp,
        left: eyeScale.wide,
        right: eyeScale.wide,
      },
      excited: eyesExcited,
    },
    vocabulary: {
      idle: eyesRest,
      interested: {
        x: 1,
        y: gaze.up,
        left: eyeScale.wide,
        right: eyeScale.wide,
      },
      excited: eyesExcited,
    },
    travel: {
      idle: {
        x: 0,
        y: gaze.down,
        left: eyeScale.sleepy,
        right: eyeScale.sleepy,
      },
      interested: {
        x: gaze.far,
        y: gaze.slightUp,
        left: eyeScale.open,
        right: eyeScale.open,
      },
      excited: eyesExcited,
    },
    skills: {
      idle: eyesRest,
      interested: {
        x: gaze.ahead,
        y: gaze.up,
        left: eyeScale.open,
        right: eyeScale.wide,
      },
      excited: eyesExcited,
    },
    linter: {
      idle: eyesRest,
      interested: {
        x: gaze.far,
        y: gaze.linterUp,
        left: eyeScale.linterWide,
        right: eyeScale.squint,
      },
      excited: eyesExcited,
    },
  },
  tickStretch: 1.4,
  emotePopScale: 0.4,
  knob: { reach: 1.5, click: -1, settle: 0.5 },
  tail: { lean: -10, wag: 14, back: -8 },
  handle: { lift: -2, yank: -3.5, drop: -1 },
  squash: { scaleX: [pressSquash.wide, 1], scaleY: [pressSquash.flat, 1] },
  blinkOrder: {
    codebase: 0,
    vocabulary: 1,
    travel: 2,
    linter: 0.5,
    skills: 1.5,
  },
};

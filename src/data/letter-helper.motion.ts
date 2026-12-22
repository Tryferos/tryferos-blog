import { mascotMoods } from '@/data/project-mascot.config';

export const helperGlances = {
  greeting: { mood: mascotMoods.idle, lookAt: { x: 0, y: 0 } },
  folding: { mood: mascotMoods.interested, lookAt: { x: 0, y: 2.8 } },
  aiming: { mood: mascotMoods.interested, lookAt: { x: 2.4, y: -2.2 } },
  cheering: { mood: mascotMoods.excited, lookAt: { x: 0, y: 0 } },
};

export const phaseGlances = {
  sign: helperGlances.greeting,
  close: helperGlances.greeting,
  summon: helperGlances.greeting,
  fold: helperGlances.folding,
  throw: helperGlances.aiming,
  cheer: helperGlances.cheering,
};

const popOvershoot = { x1: 0.3, y1: 1.5, x2: 0.5, y2: 1 };

export const helperMotion = {
  pop: [popOvershoot.x1, popOvershoot.y1, popOvershoot.x2, popOvershoot.y2],
  hidden: { scale: 0.45, dropUnits: 22 },
  quarterTurn: 90,
  bobUnits: 0.9,
  keelDegrees: 80,
  wingDegrees: -92,
  sealTuck: -80,
  cheer: { liftUnits: -5 },
  exit: { scale: 0.5, dropUnits: 8 },
  arrival: { shrink: 0, pop: 0.16, grip: 0.4, turn: 0.58 },
  folding: {
    corners: 0,
    reach: 0.24,
    sides: 0.32,
    pinchReach: 0.56,
    pinch: 0.62,
  },
  seconds: {
    shrink: 0.34,
    pop: 0.4,
    grip: 0.16,
    turn: 0.24,
    fold: 0.24,
    reach: 0.08,
    pinch: 0.2,
    shadowFade: 0.3,
    cheer: 0.4,
    exit: 0.2,
  },
} as const;

export const throwMotion = {
  gripUnits: 6,
  aim: { x: 0.82, y: -0.46, z: -0.34 },
  beats: [
    { at: 0, lean: 0, x: 0, y: 0, hand: 'pinchKeel', balance: 'pinchKeel' },
    { at: 0.27, lean: -3, x: 0, y: 0, hand: 'ready', balance: 'rest' },
    { at: 0.54, lean: -15, x: -3, y: 1.6, hand: 'windUp', balance: 'reach' },
    { at: 0.67, lean: 9, x: 3.5, y: -1.6, hand: 'release', balance: 'rest' },
    {
      at: 0.84,
      lean: 15,
      x: 4.5,
      y: 0.6,
      hand: 'followThrough',
      balance: 'trail',
    },
    { at: 1.04, lean: 6, x: 2, y: 0, hand: 'settle', balance: 'rest' },
  ],
  raisedBeat: 1,
  releaseBeat: 3,
  eases: ['easeInOut', 'easeInOut', 'easeIn', 'easeOut', 'easeInOut'],
} as const;

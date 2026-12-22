const settle = { x1: 0.4, y1: 0, x2: 0.15, y2: 1 };

export const scenePhases = {
  sign: 'sign',
  close: 'close',
  summon: 'summon',
  fold: 'fold',
  throw: 'throw',
  cheer: 'cheer',
} as const;

export const letterMotion = {
  settle: [settle.x1, settle.y1, settle.x2, settle.y2],
  tuckInsetPixels: 6,
  flapDegrees: { open: 180, edgeOn: 90, closed: 0 },
  dipScale: 0.985,
  restingShadowOpacity: 0.4,
  glideIn: { x: -18, y: 8 },
  seconds: {
    fade: 0.12,
    headingFade: 0.3,
    tuck: 0.45,
    flapHalf: 0.12,
    dip: 0.22,
  },
  at: { headingFade: 0.7, tuck: 0.05, flap: 0.46, seal: 0.56 },
} as const;

export const stamperMotion = {
  approach: { x: 150, y: -90 },
  raised: { y: -44, scale: 1.4 },
  raisedShadow: { x: 12, y: 34, scale: 0.92, opacity: 0.2 },
  pressedShadowOpacity: 0.5,
  paperNudgePixels: 2,
  seconds: { appear: 0.1, travel: 0.24, drop: 0.12, hold: 0.1, lift: 0.26 },
  dropOverlapSeconds: 0.06,
};

export const letterFlight = {
  seconds: 0.8,
  drag: 0.25,
  noseTurnShare: 0.35,
  perspective: 1100,
  climbShare: 0.5,
  routes: {
    wide: { x: 0.5, y: -0.42, clearX: 1.2, clearY: 0, depth: 520, reach: 0.38 },
    tall: { x: -0.2, y: -0.5, clearX: 0, clearY: 1.4, depth: 420, reach: 0.12 },
  },
  worldUp: { x: 0, y: -0.4, z: 0.92 },
  bankStrength: 0.4,
} as const;

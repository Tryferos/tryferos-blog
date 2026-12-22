import {
  armPoses,
  mascotCenterX,
  mascotWidth,
} from '@/data/project-mascot.geometry';

const { rootX, rootY } = armPoses.outer.rest;
const shoulder = { rootX, rootY };

export const helperArms = {
  tucked: { ...shoulder, bendX: 7, bendY: 29, tipX: 9, tipY: 29 },
  holdEnvelope: { ...shoulder, bendX: -3, bendY: 33, tipX: 4.6, tipY: 42 },
  holdSheet: { ...shoulder, bendX: -1, bendY: 27, tipX: 9.6, tipY: 34 },
  foldCorners: { ...shoulder, bendX: 5, bendY: 34, tipX: 16.4, tipY: 35.6 },
  reachSides: { ...shoulder, bendX: 0, bendY: 34, tipX: 8.6, tipY: 42 },
  foldSides: { ...shoulder, bendX: 3, bendY: 42, tipX: 16.2, tipY: 45 },
  pinchKeel: { ...shoulder, bendX: 2, bendY: 46, tipX: 17.4, tipY: 52 },
  rest: armPoses.outer.rest,
  ready: { ...shoulder, bendX: -5, bendY: 31, tipX: -4, tipY: 20 },
  windUp: { ...shoulder, bendX: -8, bendY: 24, tipX: 1, tipY: 9 },
  release: { ...shoulder, bendX: -3, bendY: 18, tipX: -12, tipY: 3 },
  followThrough: { ...shoulder, bendX: -5, bendY: 17, tipX: -12, tipY: 22 },
  settle: { ...shoulder, bendX: 0, bendY: 30, tipX: -4, tipY: 31 },
  reach: { ...shoulder, bendX: 1, bendY: 29, tipX: -5, tipY: 21 },
  trail: { ...shoulder, bendX: 3, bendY: 30, tipX: -2, tipY: 33 },
  raised: armPoses.outer.raised,
};

export const helperStage = {
  units: mascotWidth,
  paperLength: 34,
  pivot: { x: mascotCenterX, y: 30 },
  paperCenter: { x: mascotCenterX, y: 44 },
  sinkUnits: 10,
};

export const sheet = { width: 380, height: 600, center: 190 };
const cornerFold = 190;
const cornerSeam = 78.7;
const sideMeet = 268.7;
const sideFold = 458.7;
const keel = { width: 46, noseY: 111, seamY: 314.7 };

export const sheetOutlines = {
  flat: `M0 0H190V0H380V600H0Z`,
  cornersFolded: `M0 ${String(cornerFold)}L190 0L380 ${String(cornerFold)}V600H0Z`,
  sidesFolded: `M0 ${String(sideFold)}L190 0L380 ${String(sideFold)}V600H0Z`,
};

export const cornerFlap = {
  open: `M0 0L190 0L190 ${String(cornerFold)}Z`,
  folded: `M0 0L0 ${String(cornerFold)}L190 ${String(cornerFold)}Z`,
};

export const sideFlap = {
  open: `M0 0L190 ${String(cornerFold)}L190 ${String(sideFold)}Z`,
  folded: `M0 0L0 ${String(sideMeet)}L190 ${String(sideFold)}Z`,
};

export const carriedCorner = {
  open: `M0 0L190 ${String(cornerFold)}L${String(cornerSeam)} ${String(cornerFold)}Z`,
  folded: `M0 0L0 ${String(sideMeet)}L${String(cornerSeam)} ${String(cornerFold)}Z`,
};

export const planePanels = {
  keel: {
    viewBox: `0 0 ${String(keel.width)} 600`,
    outline: `M0 0L${String(keel.width)} ${String(keel.noseY)}V600H0Z`,
    flap: `M0 0L${String(keel.width)} ${String(keel.noseY)}V${String(keel.seamY)}L0 ${String(sideMeet)}Z`,
  },
  wing: {
    viewBox: `${String(keel.width)} 0 ${String(sheet.center - keel.width)} 600`,
    outline: `M${String(keel.width)} ${String(keel.noseY)}L190 ${String(sideFold)}V600H${String(keel.width)}Z`,
    flap: `M${String(keel.width)} ${String(keel.noseY)}L190 ${String(sideFold)}L${String(keel.width)} ${String(keel.seamY)}Z`,
  },
};

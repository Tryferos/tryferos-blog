export const mascotViewBox = '0 0 40 40';
export const mascotWidth = 40;
export const mascotCenterX = 20;
export const mascotShadeOffset = { x: -1.2, y: -2.8 };
export const mascotShineWidth = 2.2;

export const mascotShines = {
  codebase: 'M10.4 15.5Q10.2 10 15 9.4',
  vocabulary: 'M7 16V12Q7 9.6 10 9.7',
  skills: 'M10.2 15.5Q11.4 9.4 16.4 7.6',
  travel: 'M10 15.5Q10.8 9 16.4 7.2',
  linter: 'M11.4 18.4Q12.4 13.4 17 11.8',
};

export const braceGeometry = {
  top: 5,
  bottom: 37.4,
  wall: 34.2,
  shoulder: { x: 27.6, y: 11.4 },
  hipY: 31,
  nibY: 21,
  nibHalfHeight: 7,
  nibNeck: 2.4,
  tipHalfHeight: 1.1,
  tipBulge: 1.6,
};
export const bracePoses = {
  rest: { reach: 3.6, drop: 0 },
  closed: { reach: 1.4, drop: 0 },
  open: { reach: 5.4, drop: -1 },
  flung: { reach: 7, drop: -3 },
  drooped: { reach: 2.6, drop: 3 },
};

export const bookGeometry = {
  spine: { top: 9.6, bottom: 36 },
  fold: { x: 23, top: 5.4, bottom: 32.4 },
  crown: { x: 29, top: 4.4, bottom: 31.6 },
  page: { edge: 37.4, top: 6, bottom: 32.9, corner: 2.7 },
  edgeTuck: 0.25,
};
export const bookPoses = {
  rest: 0,
  open: 2.6,
  raised: 6,
  dropped: -4,
  drooped: -2,
};

export const burrGeometry = {
  center: { x: 20, y: 21 },
  spikes: 9,
  valleyRadius: 13.6,
  tipRadius: 20.4,
  tipSpread: 0.05,
  tipPosition: 0.5,
  smoothRadius: 15.4,
  smoothHandle: { angle: 13.2, radius: 15.82 },
};
export const burrPoses = {
  rest: 1,
  bristled: 1.3,
  flat: 0.45,
  smooth: 0,
};

export const pinPath =
  'M20 38.4C18.8 38.4 18.2 37.4 17.4 36C14.4 30.6 5.4 26 5.4 16.6C5.4 8.6 12 2.2 20 2.2C28 2.2 34.6 8.6 34.6 16.6C34.6 26 25.6 30.6 22.6 36C21.8 37.4 21.2 38.4 20 38.4Z';
export const pinFace = { cx: 20, cy: 16.8, r: 10.2 };
export const octopusHeadPath =
  'M20 2.8C29.4 2.8 35 9.4 35 17.6C35 24.6 32.4 30 28 30H12C7.6 30 5 24.6 5 17.6C5 9.4 10.6 2.8 20 2.8Z';

export const armWidth = 6.6;
const outerRoot = { rootX: 9.6, rootY: 26 };
const innerRoot = { rootX: 16.4, rootY: 26 };
export const armPoses = {
  outer: {
    rest: { ...outerRoot, bendX: 8.6, bendY: 34, tipX: 4.4, tipY: 34.6 },
    curled: { ...outerRoot, bendX: 7.4, bendY: 34, tipX: 1.8, tipY: 30.6 },
    raised: { ...outerRoot, bendX: 0, bendY: 29, tipX: -0.6, tipY: 17 },
    waved: { ...outerRoot, bendX: 2, bendY: 31, tipX: -3.4, tipY: 21.6 },
    slumped: { ...outerRoot, bendX: 8, bendY: 35.4, tipX: 2.8, tipY: 36.2 },
  },
  inner: {
    rest: { ...innerRoot, bendX: 16.4, bendY: 33, tipX: 14.8, tipY: 36.4 },
    curled: { ...innerRoot, bendX: 16.4, bendY: 33, tipX: 13.6, tipY: 36.4 },
    raised: { ...innerRoot, bendX: 15, bendY: 34, tipX: 9.6, tipY: 36.4 },
    waved: { ...innerRoot, bendX: 16, bendY: 34, tipX: 12, tipY: 36.4 },
    slumped: { ...innerRoot, bendX: 16.4, bendY: 34, tipX: 13.6, tipY: 36.6 },
  },
};

export const eyePlacements = {
  codebase: { y: 21.4, gap: 5.6 },
  vocabulary: { y: 20.6, gap: 7.4 },
  skills: { y: 18.6, gap: 5.8 },
  travel: { y: 17.4, gap: 5.4 },
  linter: { y: 21.8, gap: 5 },
};

const openEyeWidth = 4.2;
const closedEyeWidth = 2.3;
export const eyeShapes = {
  open: {
    halfWidth: 0,
    halfHeight: 1.5,
    lift: 0,
    sag: 0,
    stroke: openEyeWidth,
  },
  wide: {
    halfWidth: 0,
    halfHeight: 2.1,
    lift: 0,
    sag: 0,
    stroke: 4.6,
  },
  narrow: {
    halfWidth: 0.9,
    halfHeight: 0,
    lift: 0,
    sag: 0,
    stroke: 3,
  },
  squeezed: {
    halfWidth: 2.4,
    halfHeight: 0,
    lift: 0,
    sag: 0,
    stroke: closedEyeWidth,
  },
  happy: {
    halfWidth: 2.9,
    halfHeight: 0,
    lift: 6,
    sag: 1.5,
    stroke: closedEyeWidth,
  },
  asleep: {
    halfWidth: 2.6,
    halfHeight: 0,
    lift: -4,
    sag: -1,
    stroke: closedEyeWidth,
  },
};

export const ribbonPath = 'M17.6 30H22.4V40.6L20 38.6L17.6 40.6Z';
export const pinShadow = { cx: 20, cy: 39, rx: 5.5, ry: 1.5 };

export const codeTagPaths = {
  left: 'M31.5 -5.5L28 -2L31.5 1.5',
  slash: 'M37.2 -6.5L34.8 2.5',
  right: 'M40.5 -5.5L44 -2L40.5 1.5',
};
export const emoteStrokeWidth = 2;
export const cleanCheck = {
  badge: { cx: 36.5, cy: 5, r: 6 },
  path: 'M33.7 5.2L35.8 7.3L39.4 3.1',
};
export const flyingLetters = [
  { letter: 'A', x: 8, y: -4 },
  { letter: 'b', x: 20, y: -8 },
  { letter: 'c', x: 32, y: -4 },
];
export const letterSize = 9;
export const juggledShapes = {
  circle: { cx: 2, cy: 4, r: 3.2 },
  square: { x: 17, y: -7.6, width: 6, height: 6, rx: 1.4 },
  triangle: 'M38 1.2L41.4 6.8H34.6Z',
};
export const sleepLetters = [
  { path: 'M33.4 -2.4H37.4L33.4 2.6H37.4', width: 1.7 },
  { path: 'M40 -9H45L40 -2.8H45', width: 1.9 },
];

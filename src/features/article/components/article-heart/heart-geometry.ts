const leftEyeX = 36;
const rightEyeX = 64;

export const heartGeometry = {
  path: 'M50 88C50 88 6 61 6 31C6 15 17 5 31 5C40 5 46 10 50 17C54 10 60 5 69 5C83 5 94 15 94 31C94 61 50 88 50 88Z',
  wavePath: 'M0 4Q25 0 50 4T100 4T150 4T200 4V110H0Z',
  shinePath: 'M17 30Q18 18 29 15',
  width: 100,
  height: 92,
  eyeCenters: [leftEyeX, rightEyeX],
  eyeY: 44,
  eyeRadiusX: 5.5,
  eyeRadiusY: 7,
  smileHalfWidth: 7,
  smileBaseY: 48,
  smileTopY: 37,
  strokeWidth: 7,
  outlineWidth: 8,
  emptyLiquidY: 94,
  liquidTravel: 100,
  waveLength: 100,
  fullEyeGrowth: 0.4,
};

export function smilePath(eyeX: number) {
  const { smileHalfWidth, smileBaseY, smileTopY } = heartGeometry;
  const left = String(eyeX - smileHalfWidth);
  const right = String(eyeX + smileHalfWidth);
  return `M${left} ${String(smileBaseY)}Q${String(eyeX)} ${String(smileTopY)} ${right} ${String(smileBaseY)}`;
}

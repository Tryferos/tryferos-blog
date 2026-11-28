import { heartGeometry } from '../../data/heart.geometry';

export function smilePath(eyeX: number) {
  const { smileHalfWidth, smileBaseY, smileTopY } = heartGeometry;
  const left = String(eyeX - smileHalfWidth);
  const right = String(eyeX + smileHalfWidth);
  return `M${left} ${String(smileBaseY)}Q${String(eyeX)} ${String(smileTopY)} ${right} ${String(smileBaseY)}`;
}

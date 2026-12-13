import { mascotGeometry } from '../data/project-mascot.geometry';

export const eyeCenters = [mascotGeometry.leftEyeX, mascotGeometry.rightEyeX];

export function happyEyePath(x: number) {
  const { eyeY, happyEyeHalfWidth, happyEyeControlLift, happyEyeBaseOffset } =
    mascotGeometry;
  const baseY = eyeY + happyEyeBaseOffset;
  const left = x - happyEyeHalfWidth;
  const right = x + happyEyeHalfWidth;
  return `M${String(left)} ${String(baseY)}Q${String(x)} ${String(baseY - happyEyeControlLift)} ${String(right)} ${String(baseY)}`;
}

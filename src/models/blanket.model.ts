import { blanketMotion as motion } from '@/data/motion.tokens';
import { blanketLegs, blanketPoses } from '@/data/blanket.poses';
import type { BlanketStage, BlanketPose, LegKey } from '@/types/blanket.types';

const half = 0.5;
const legEase = 'cubic-bezier(0.45,0,0.55,1)';
const shoulder = 0.24;
const fold = 0.3;
const trailingCorner = 0.78;

function seam(stage: BlanketStage, y: number, slack: number) {
  const { width } = stage;
  const left = y - slack;
  const right = y - slack * trailingCorner;
  const middle = width * half;
  const leftHand = middle - motion.span;
  const rightHand = middle + motion.span;
  return [
    'M',
    0,
    left,
    'C',
    width * shoulder,
    left,
    leftHand * (1 - fold),
    y,
    leftHand,
    y,
    'H',
    rightHand,
    'C',
    rightHand + leftHand * fold,
    y,
    width * (1 - shoulder),
    right,
    width,
    right,
  ].join(' ');
}

function translate(x: number, y: number) {
  return `translate(${String(x)}px, ${String(y)}px)`;
}

function stretch(x: number, y: number) {
  return `scale(${String(x)}, ${String(y)})`;
}

function frame(stage: BlanketStage, pose: BlanketPose) {
  const { icon, width, height, night } = stage;
  const direction = night ? 1 : -1;
  const isLaunching = pose.at < blanketPoses.grip;
  const anchor = night ? 0 : height;
  const edge = anchor + direction * (motion.hemStart + height * pose.pull);
  const x = isLaunching ? icon.x + icon.width * half : width * half;
  const y = isLaunching
    ? icon.y + icon.height * half
    : edge + direction * motion.reach * pose.size;
  const scale = isLaunching ? icon.width / motion.viewBoxSize : motion.scale;
  const fabric = Math.min(height, width);
  const curve = seam(stage, edge, direction * fabric * pose.slack);
  const far = night ? height : 0;
  const grip = translate(x, isLaunching ? y : edge);
  const reach = isLaunching ? 0 : 1;
  const timing = { offset: pose.at, easing: pose.easing };
  const straining = pose.strain;
  const transform = (value: string) => ({ ...timing, transform: value });
  return {
    clip: {
      ...timing,
      clipPath: `path("${curve} L${String(width)} ${String(far)} H0Z")`,
    },
    hem: { ...timing, d: `path("${curve}")` },
    head: transform(
      `${translate(x, y)} rotate(${String(pose.tilt)}deg) ${stretch(scale, scale * pose.size)}`,
    ),
    eyes: {
      ...transform(
        `${translate(0, direction * motion.gaze * pose.gaze)} scaleY(${String(pose.blink)})`,
      ),
      opacity: straining ? 0 : 1,
    },
    strain: { ...timing, opacity: straining ? 1 : 0 },
    arms: transform(`${grip} ${stretch(reach, reach * direction * pose.size)}`),
    hands: transform(`${grip} scale(${String(reach)})`),
  };
}

export function timeline(stage: BlanketStage) {
  const poses = stage.night ? blanketPoses.down : blanketPoses.up;
  return poses.map(pose => frame(stage, pose));
}

function legStep(angle: number, key: LegKey) {
  return {
    offset: key.at,
    easing: legEase,
    transform: `rotate(${String(angle)}deg) scale(${String(key.size)})`,
  };
}

export function legs(night: boolean) {
  const keys = night ? blanketLegs.down : blanketLegs.up;
  return {
    left: keys.map(key => legStep(key.left, key)),
    right: keys.map(key => legStep(key.right, key)),
  };
}

import { blanketMotion as motion } from '@/data/motion.tokens';
import {
  blanketEyes,
  blanketLaunch,
  blanketLegs,
  blanketPoses,
} from '@/data/blanket.poses';
import type {
  BlanketBody,
  BlanketStage,
  BlanketPose,
  EyeKey,
  LaunchKey,
  LegKey,
} from '@/types/blanket.types';

const half = 0.5;
const legEase = 'cubic-bezier(0.45,0,0.55,1)';
const shoulder = 0.24;
const fold = 0.3;
const trailingCorner = 0.78;
const eyeEase = 'cubic-bezier(0.32,0,0.22,1)';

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

function sheet(stage: BlanketStage, pull: number, slack: number) {
  const { width, height, night } = stage;
  const direction = night ? 1 : -1;
  const anchor = night ? 0 : height;
  const edge = anchor + direction * (motion.hemStart + height * pull);
  const fabric = Math.min(height, width);
  const curve = seam(stage, edge, direction * fabric * slack);
  const far = night ? height : 0;
  return {
    edge,
    curve,
    clip: `path("${curve} L${String(width)} ${String(far)} H0Z")`,
  };
}

function landing(stage: BlanketStage, pose: BlanketPose) {
  const direction = stage.night ? 1 : -1;
  const { edge } = sheet(stage, pose.pull, pose.slack);
  return {
    x: stage.width * half,
    y: edge + direction * motion.reach * pose.size,
  };
}

function lerp(from: number, to: number, amount: number) {
  return from + (to - from) * amount;
}

function phases(night: boolean) {
  const pull = night ? motion.downMilliseconds : motion.upMilliseconds;
  const total = motion.launchMilliseconds + pull;
  return {
    launch: (at: number) => (at * motion.launchMilliseconds) / total,
    pull: (at: number) => (motion.launchMilliseconds + at * pull) / total,
  };
}

export function duration(night: boolean) {
  const pull = night ? motion.downMilliseconds : motion.upMilliseconds;
  return motion.launchMilliseconds + pull;
}

function layers(
  stage: BlanketStage,
  cloth: ReturnType<typeof sheet>,
  body: BlanketBody,
  timing: { offset: number; easing: string },
) {
  const direction = stage.night ? 1 : -1;
  const { reach, scale, size, handScale } = body;
  const transform = (value: string) => ({ ...timing, transform: value });
  return {
    clip: { ...timing, clipPath: cloth.clip },
    hem: { ...timing, d: `path("${cloth.curve}")` },
    head: transform(
      `${translate(body.x, body.y)} rotate(${String(body.tilt)}deg) ${stretch(scale, scale * size)}`,
    ),
    arms: transform(`${body.grip} ${stretch(reach, direction * body.raise)}`),
    hand: transform(stretch(handScale, handScale)),
    hands: transform(`${body.grip} scale(${String(reach)})`),
  };
}

function launchFrame(stage: BlanketStage, key: LaunchKey, offset: number) {
  const { icon, night } = stage;
  const direction = night ? 1 : -1;
  const target = landing(stage, blanketPoses.grab);
  const perch = icon.width / motion.viewBoxSize;
  const center = icon.x + icon.width * half;
  const room = Math.min(center, stage.width - center);
  const inset = Math.max(0, motion.inset - room) * key.reach;
  const x = lerp(center - inset, target.x, key.travel);
  const y =
    lerp(icon.y + icon.height * half - key.lift, target.y, key.travel) +
    (direction * motion.arc * key.travel * (1 - key.travel)) / (half * half);
  const raise = key.raise * lerp(direction, 1, key.travel);
  return layers(
    stage,
    sheet(stage, 0, 0),
    {
      x,
      y,
      grip: translate(x, y - direction * motion.reach * raise),
      scale: lerp(key.scale ?? perch, motion.scale, key.travel),
      size: key.size,
      tilt: key.tilt,
      reach: key.reach,
      handScale: lerp(motion.launchHandScale, 1, key.travel),
      raise,
    },
    { offset, easing: key.easing },
  );
}

function pullFrame(stage: BlanketStage, pose: BlanketPose, offset: number) {
  const cloth = sheet(stage, pose.pull, pose.slack);
  const { x, y } = landing(stage, pose);
  return layers(
    stage,
    cloth,
    {
      x,
      y,
      grip: translate(x, cloth.edge),
      scale: motion.scale,
      size: pose.size,
      tilt: pose.tilt,
      reach: 1,
      handScale: 1,
      raise: pose.size,
    },
    { offset, easing: pose.easing },
  );
}

export function timeline(stage: BlanketStage) {
  const poses = stage.night ? blanketPoses.down : blanketPoses.up;
  const phase = phases(stage.night);
  return [
    ...blanketLaunch.map(key => launchFrame(stage, key, phase.launch(key.at))),
    ...poses.map(pose => pullFrame(stage, pose, phase.pull(pose.at))),
  ];
}

function legStep(angle: number, offset: number, key: LegKey) {
  return {
    offset,
    easing: legEase,
    transform: `rotate(${String(angle)}deg) scale(${String(key.size)})`,
  };
}

export function legs(night: boolean) {
  const phase = phases(night);
  const keys = [
    ...blanketLegs.launch.map(key => ({ ...key, at: phase.launch(key.at) })),
    ...(night ? blanketLegs.down : blanketLegs.up).map(key => ({
      ...key,
      at: phase.pull(key.at),
    })),
  ];
  return {
    left: keys.map(key => legStep(key.left, key.at, key)),
    right: keys.map(key => legStep(key.right, key.at, key)),
  };
}

function eyeStep(key: EyeKey, direction: number, side: number) {
  return {
    offset: key.at,
    easing: eyeEase,
    transform: `${translate(key.x, direction * key.look)} rotate(${String(side * key.angle)}deg) ${stretch(1, key.open)}`,
  };
}

export function eyes(night: boolean) {
  const phase = phases(night);
  const direction = night ? 1 : -1;
  const keys = [
    ...blanketEyes.launch.map(key => ({ ...key, at: phase.launch(key.at) })),
    ...(night ? blanketEyes.down : blanketEyes.up).map(key => ({
      ...key,
      at: phase.pull(key.at),
    })),
  ];
  return {
    left: keys.map(key => eyeStep(key, direction, 1)),
    right: keys.map(key => eyeStep(key, direction, -1)),
  };
}

export function droplets(stage: BlanketStage) {
  const phase = phases(stage.night);
  const tugs = stage.night ? blanketPoses.tugs.down : blanketPoses.tugs.up;
  const origins = [];
  const drops = [];
  for (const tug of tugs) {
    const { x, y } = landing(stage, tug);
    const transform = `${translate(x, y)} ${stretch(motion.scale, motion.scale)}`;
    for (const drop of blanketPoses.droplets) {
      const offset = phase.pull(tug.at + drop.at);
      origins.push({ offset, transform });
      drops.push({
        offset,
        opacity: drop.opacity,
        transform: translate(
          drop.drift * motion.effortDrift,
          -drop.rise * motion.effortDrift,
        ),
      });
    }
  }
  return { origins, drops };
}

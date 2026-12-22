import type { AnimationSequence } from 'motion/react';

import {
  carriedCorner,
  cornerFlap,
  helperArms,
  sheetOutlines,
  sideFlap,
} from '@/data/letter-helper.geometry';
import { helperMotion, throwMotion } from '@/data/letter-helper.motion';
import { letterMotion } from '@/data/letter.motion';
import { armPath } from '@/lib/project-mascot-shapes';
import type { ArmMove } from '../../types/letter-helper.types';
import type { SceneMeasurements } from '../../types/letter-scene.types';
import { part } from './part';

const { arrival, folding, seconds } = helperMotion;
const { settle } = letterMotion;
const instantly = { duration: 0 };
const middle = 0.5;
const arms = {
  left: { name: 'arm-left', isMirrored: false },
  right: { name: 'arm-right', isMirrored: true },
};

export function summonHelper(scene: SceneMeasurements): AnimationSequence {
  const { centerPixels, helper } = scene;
  const { hidden, pop, quarterTurn } = helperMotion;
  const rested = centerPixels + helper.sinkPixels;
  const shrink = {
    at: arrival.shrink,
    duration: seconds.shrink,
    ease: settle,
  };
  const turn = { at: arrival.turn, duration: seconds.turn, ease: settle };
  const turned = arrival.turn + seconds.turn;
  return [
    [
      part('stage'),
      { x: helper.paperCenter.x, y: helper.paperCenter.y },
      { at: 0, ...instantly },
    ],
    [
      `${part('envelope')}, ${part('shadow')}`,
      { y: [centerPixels, rested], scale: [1, helper.envelopeScale] },
      shrink,
    ],
    [
      part('helper'),
      {
        opacity: [0, 1],
      },
      { at: arrival.pop, ...instantly },
    ],
    [
      part('helper'),
      {
        y: [hidden.dropUnits * helper.unitPixels, 0],
        scale: [hidden.scale, 1],
      },
      { at: arrival.pop, duration: seconds.pop, ease: pop },
    ],
    [part('arms'), { opacity: [0, 1] }, { at: arrival.grip, ...instantly }],
    ...moveArms({
      from: 'tucked',
      to: 'holdEnvelope',
      at: arrival.grip,
      duration: seconds.grip,
    }),
    [
      `${part('envelope')}, ${part('shadow')}`,
      { rotate: [0, quarterTurn] },
      turn,
    ],
    ...moveArms({
      from: 'holdEnvelope',
      to: 'holdSheet',
      at: arrival.turn,
      duration: seconds.turn,
    }),
    [part('sheet'), { opacity: [0, 1] }, { at: turned, ...instantly }],
    [part('envelope'), { opacity: [1, 0] }, { at: turned, ...instantly }],
  ];
}

export function foldPlane({ helper }: SceneMeasurements): AnimationSequence {
  const { keelDegrees, sealTuck, wingDegrees } = helperMotion;
  const pinch = { at: folding.pinch, duration: seconds.pinch, ease: settle };
  return [
    [
      part('shadow'),
      { opacity: 0 },
      { at: folding.corners, duration: seconds.shadowFade },
    ],
    ...foldFlaps('corner', cornerFlap, folding.corners),
    ...reshape('flat', 'cornersFolded', folding.corners),
    ...moveArms({
      from: 'holdSheet',
      to: 'foldCorners',
      at: folding.corners,
      duration: seconds.fold,
    }),
    ...bob(folding.corners, helper.unitPixels),

    ...moveArms({
      from: 'foldCorners',
      to: 'reachSides',
      at: folding.reach,
      duration: seconds.reach,
    }),
    ...foldFlaps('side', sideFlap, folding.sides),
    ...reshape('cornersFolded', 'sidesFolded', folding.sides),
    ...carryCorners(folding.sides),
    ...moveArms({
      from: 'reachSides',
      to: 'foldSides',
      at: folding.sides,
      duration: seconds.fold,
    }),
    ...bob(folding.sides, helper.unitPixels),

    ...moveArms({
      from: 'foldSides',
      to: 'pinchKeel',
      at: folding.pinchReach,
      duration: seconds.reach,
    }),
    [part('sheet'), { opacity: [1, 0] }, { at: folding.pinch, ...instantly }],
    [part('plane'), { opacity: [0, 1] }, { at: folding.pinch, ...instantly }],
    [part('keel'), { rotateY: [0, keelDegrees] }, pinch],
    [part('wing'), { rotateY: [0, wingDegrees] }, pinch],
    [part('tucked-seal'), { y: [0, sealTuck] }, pinch],
    ...bob(folding.pinch, helper.unitPixels),
  ];
}

export function throwArm({ helper }: SceneMeasurements): AnimationSequence {
  const { beats, eases } = throwMotion;
  const { unitPixels } = helper;
  const duration = beats.at(-1)?.at ?? 0;
  const transition = () => ({
    at: 0,
    duration,
    times: beats.map(({ at }) => at / duration),
    ease: [...eases],
  });
  return [
    [
      part('helper'),
      {
        rotate: beats.map(({ lean }) => lean),
        x: beats.map(({ x }) => x * unitPixels),
        y: beats.map(({ y }) => y * unitPixels),
      },
      transition(),
    ],
    [
      part(arms.right.name),
      { d: beats.map(({ hand }) => armPath(helperArms[hand], true)) },
      transition(),
    ],
    [
      part(arms.left.name),
      { d: beats.map(({ balance }) => armPath(helperArms[balance], false)) },
      transition(),
    ],
  ];
}

export function cheer({ helper }: SceneMeasurements): AnimationSequence {
  const { cheer: hop, exit } = helperMotion;
  const { unitPixels } = helper;
  const last = throwMotion.beats.at(-1);
  if (!last) return [];
  return [
    [
      part('helper'),
      {
        rotate: [last.lean, 0, 0],
        x: [last.x * unitPixels, 0, 0],
        y: [last.y * unitPixels, hop.liftUnits * unitPixels, 0],
      },
      { at: 0, duration: seconds.cheer, ease: ['easeOut', 'easeIn'] },
    ],
    ...moveArm(arms.left, {
      from: last.balance,
      to: 'raised',
      at: 0,
      duration: seconds.grip,
    }),
    ...moveArm(arms.right, {
      from: last.hand,
      to: 'raised',
      at: 0,
      duration: seconds.grip,
    }),
    [
      part('helper'),
      {
        y: [0, exit.dropUnits * unitPixels],
        scale: [1, exit.scale],
        opacity: [1, 0],
      },
      { at: seconds.cheer, duration: seconds.exit, ease: 'easeIn' },
    ],
  ];
}

function foldFlaps(
  name: string,
  shape: { open: string; folded: string },
  start: number,
): AnimationSequence {
  return [
    [part(name), { opacity: [0, 1] }, { at: start, ...instantly }],
    [
      part(`${name}-fold`),
      { d: [shape.open, shape.folded] },
      { at: start, duration: seconds.fold, ease: 'easeInOut' },
    ],
    [
      part(`${name}-outside`),
      { opacity: [1, 0] },
      { at: start + seconds.fold * middle, ...instantly },
    ],
  ];
}

function carryCorners(start: number): AnimationSequence {
  return [
    [part('corner'), { opacity: [1, 0] }, { at: start, ...instantly }],
    [part('carried'), { opacity: [0, 1] }, { at: start, ...instantly }],
    [
      part('carried'),
      { d: [carriedCorner.open, carriedCorner.folded] },
      { at: start, duration: seconds.fold, ease: 'easeInOut' },
    ],
    [
      part('carried'),
      { opacity: [1, 0] },
      { at: start + seconds.fold * middle, ...instantly },
    ],
  ];
}

function reshape(
  from: keyof typeof sheetOutlines,
  to: keyof typeof sheetOutlines,
  start: number,
): AnimationSequence {
  return [
    [
      part('outline'),
      { d: [sheetOutlines[from], sheetOutlines[to]] },
      { at: start, ...instantly },
    ],
  ];
}

function moveArms(move: ArmMove): AnimationSequence {
  return [...moveArm(arms.left, move), ...moveArm(arms.right, move)];
}

function moveArm(
  { name, isMirrored }: (typeof arms)[keyof typeof arms],
  { from, to, at, duration }: ArmMove,
): AnimationSequence {
  const shapes = [from, to].map(pose => armPath(helperArms[pose], isMirrored));
  return [[part(name), { d: shapes }, { at, duration, ease: 'easeInOut' }]];
}

function bob(start: number, unitPixels: number): AnimationSequence {
  return [
    [
      part('helper'),
      { y: [0, helperMotion.bobUnits * unitPixels, 0] },
      { at: start, duration: seconds.fold, ease: 'easeInOut' },
    ],
  ];
}

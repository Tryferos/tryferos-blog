import type { AnimationSequence } from 'motion/react';

import { letterMotion, stamperMotion } from '@/data/letter.motion';
import type { Point, SceneMeasurements } from '../../types/letter-scene.types';
import { part } from './part';

const { at, flapDegrees, seconds, settle } = letterMotion;

export function signLetter(target: Point): AnimationSequence {
  const impact = impactAt(0);
  const { paperNudgePixels } = stamperMotion;
  return [
    ...pressStamper(target, 0),
    [part('mark'), { opacity: [0, 1] }, { at: impact, duration: 0 }],
    [
      part('letter'),
      { y: [0, paperNudgePixels, 0] },
      { at: impact, duration: seconds.dip },
    ],
  ];
}

export function sealLetter(measurements: SceneMeasurements): AnimationSequence {
  const { centerPixels, sealCenter, tuckPixels } = measurements;
  const { dipScale, restingShadowOpacity } = letterMotion;
  const tuck = { at: at.tuck, duration: seconds.tuck, ease: settle };
  const impact = impactAt(at.seal);
  return [
    [part('send'), { opacity: [1, 0] }, { at: 0, duration: seconds.fade }],
    [
      part('heading'),
      { opacity: [1, 0] },
      { at: at.headingFade, duration: seconds.headingFade },
    ],
    [part('letter'), { y: [0, tuckPixels] }, tuck],
    [part('envelope'), { y: [0, centerPixels] }, tuck],
    [
      part('shadow'),
      { y: [0, centerPixels], opacity: [0, restingShadowOpacity] },
      tuck,
    ],
    [
      part('flap-open'),
      { rotateX: [flapDegrees.open, flapDegrees.edgeOn] },
      { at: at.flap, duration: seconds.flapHalf, ease: 'easeIn' },
    ],
    [
      part('flap-closed'),
      { rotateX: [flapDegrees.edgeOn, flapDegrees.closed] },
      {
        at: at.flap + seconds.flapHalf,
        duration: seconds.flapHalf,
        ease: 'easeOut',
      },
    ],
    ...pressStamper(sealCenter, at.seal),
    [part('seal'), { opacity: [0, 1] }, { at: impact, duration: 0 }],
    [
      part('envelope'),
      { scale: [1, dipScale, 1] },
      { at: impact, duration: seconds.dip },
    ],
  ];
}

function impactAt(start: number) {
  const { dropOverlapSeconds, seconds: stamper } = stamperMotion;
  return start + stamper.travel - dropOverlapSeconds + stamper.drop;
}

function pressStamper(target: Point, start: number): AnimationSequence {
  const {
    approach,
    pressedShadowOpacity,
    raised,
    raisedShadow,
    seconds: stamper,
  } = stamperMotion;
  const impact = impactAt(start);
  const away = { x: target.x + approach.x, y: target.y + approach.y };
  const drop = {
    at: impact - stamper.drop,
    duration: stamper.drop,
    ease: 'easeIn',
  } as const;
  const lift = {
    at: impact + stamper.hold,
    duration: stamper.lift,
    ease: 'easeOut',
  } as const;
  const travel = {
    at: start,
    duration: stamper.travel,
    ease: 'easeOut',
  } as const;

  return [
    [
      part('stamper'),
      { opacity: [0, 1] },
      { at: start, duration: stamper.appear },
    ],
    [part('stamper'), { x: [away.x, target.x], y: [away.y, target.y] }, travel],
    [
      part('stamper-body'),
      { y: [raised.y, 0], scale: [raised.scale, 1] },
      drop,
    ],
    [
      part('stamper-shadow'),
      {
        x: [raisedShadow.x, 0],
        y: [raisedShadow.y, 0],
        scale: [raisedShadow.scale, 1],
        opacity: [raisedShadow.opacity, pressedShadowOpacity],
      },
      drop,
    ],
    [
      part('stamper-body'),
      { y: [0, raised.y], scale: [1, raised.scale] },
      lift,
    ],
    [
      part('stamper-shadow'),
      {
        x: [0, raisedShadow.x],
        y: [0, raisedShadow.y],
        scale: [1, raisedShadow.scale],
        opacity: [pressedShadowOpacity, raisedShadow.opacity],
      },
      lift,
    ],
    [
      part('stamper'),
      { x: [target.x, away.x], y: [target.y, away.y] },
      { ...lift, ease: 'easeIn' },
    ],
    [
      part('stamper'),
      { opacity: [1, 0] },
      {
        at: impact + stamper.hold + stamper.lift - stamper.appear,
        duration: stamper.appear,
      },
    ],
  ];
}

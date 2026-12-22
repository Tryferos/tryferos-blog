import { easeIn, easeInOut, easeOut, interpolate } from 'motion/react';

import { helperArms, helperStage } from '@/data/letter-helper.geometry';
import { throwMotion } from '@/data/letter-helper.motion';
import { mascotWidth } from '@/data/project-mascot.geometry';
import { add, mix, noseUp, scale, unit } from './vector';

const halfTurnDegrees = 180;
const easings = { easeIn, easeInOut, easeOut };

export function heldPlane(unitPixels: number) {
  const { aim, beats, eases, gripUnits, raisedBeat } = throwMotion;
  const { paperCenter, pivot } = helperStage;
  const times = beats.map(({ at }) => at);
  const track = (values: number[]) =>
    interpolate(times, values, { ease: eases.map(name => easings[name]) });

  const lean = track(beats.map(beat => beat.lean));
  const shiftX = track(beats.map(beat => beat.x));
  const shiftY = track(beats.map(beat => beat.y));
  const handX = track(
    beats.map(({ hand }) => mascotWidth - helperArms[hand].tipX),
  );
  const handY = track(beats.map(({ hand }) => helperArms[hand].tipY));
  const raise = track(beats.map((_, beat) => (beat < raisedBeat ? 0 : 1)));

  function placedAt(seconds: number) {
    const angle = (lean(seconds) * Math.PI) / halfTurnDegrees;
    const armX = handX(seconds) - pivot.x;
    const armY = handY(seconds) - pivot.y;
    const hand = {
      x: pivot.x + armX * Math.cos(angle) - armY * Math.sin(angle),
      y: pivot.y + armX * Math.sin(angle) + armY * Math.cos(angle),
    };
    const raised = raise(seconds);
    const nose = unit(mix(noseUp, unit(aim), raised));
    const held = {
      x: hand.x + shiftX(seconds) - paperCenter.x,
      y: hand.y + shiftY(seconds) - paperCenter.y,
      z: 0,
    };
    return { raised, nose, position: add(held, scale(nose, gripUnits)) };
  }

  const pinched = placedAt(0).position;

  return (seconds: number) => {
    const { raised, nose, position } = placedAt(seconds);
    const gripped = add(position, scale(pinched, raised - 1));
    return { raised, nose, position: scale(gripped, unitPixels) };
  };
}

import {
  type AnimationSequence,
  motionValue,
  type useAnimate,
} from 'motion/react';

import { phaseGlances } from '@/data/letter-helper.motion';
import { scenePhases } from '@/data/letter.motion';
import type {
  PlaybackOptions,
  ScenePart,
  SceneMeasurements,
} from '../../types/letter-scene.types';
import { centerOf, measureScene } from '../measure-scene';
import { paperFlight } from '../paper-flight/paper-flight';
import { cheer, foldPlane, summonHelper, throwArm } from './helper-timeline';
import { sealLetter, signLetter } from './letter-timeline';
import { part } from './part';
import { sequenceSeconds } from './sequence-seconds';

export function signingParts(desk: Element): ScenePart[] {
  const target = centerOf(desk, 'mark');
  return target
    ? [{ phase: scenePhases.sign, sequence: signLetter(target) }]
    : [];
}

export function shippingParts(desk: Element): ScenePart[] {
  const measurements = measureScene(desk);
  if (!measurements) return [];
  return [
    { phase: scenePhases.close, sequence: sealLetter(measurements) },
    { phase: scenePhases.summon, sequence: summonHelper(measurements) },
    { phase: scenePhases.fold, sequence: foldPlane(measurements) },
    {
      phase: scenePhases.throw,
      sequence: throwArm(measurements),
      overhang: flyPlane(desk, measurements),
    },
    { phase: scenePhases.cheer, sequence: cheer(measurements) },
  ];
}

export function playScene(
  animate: ReturnType<typeof useAnimate>[1],
  parts: ScenePart[],
  { onGlance, onUpdate }: PlaybackOptions,
) {
  let end = 0;
  const phases = parts.map(({ phase, sequence, overhang = [] }) => {
    const start = end;
    end += sequenceSeconds(sequence);
    return { name: phase, start, sequence: [...sequence, ...overhang] };
  });
  const steps = phases.map(({ start, sequence }) => ({ at: start, sequence }));
  const seconds = Math.max(
    end,
    ...steps.map(({ at, sequence }) => at + sequenceSeconds(sequence)),
  );

  function tick(time: number) {
    const current = phases.findLast(({ start }) => start <= time);
    if (current) onGlance(phaseGlances[current.name]);
    onUpdate?.(time);
  }

  const controls = animate([
    ...steps,
    [tick, [0, seconds], { at: 0, duration: seconds, ease: 'linear' }],
  ]);
  return { controls, seconds, phases };
}

function flyPlane(
  desk: Element,
  measurements: SceneMeasurements,
): AnimationSequence {
  const plane = desk.querySelector<HTMLElement>(part('plane'));
  if (!plane) return [];
  const { seconds, transformAt } = paperFlight(measurements);
  const clock = motionValue(0);
  clock.on('change', time => {
    plane.style.transform = transformAt(time);
  });
  return [[clock, [0, seconds], { at: 0, duration: seconds, ease: 'linear' }]];
}

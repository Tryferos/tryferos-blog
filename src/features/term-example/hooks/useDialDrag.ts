import type { AnimationPlaybackControls } from 'motion/react';
import { useRef, useState } from 'react';
import type { PointerEvent } from 'react';

import {
  centerRatio,
  degreesPerRadian,
  dialClickTravelDegrees,
  dialDeadZonePixels,
  dialFlick,
} from '../data/style-dial';
import { shortestTurn, spinDial } from '../lib/dial';
import type { DialDrag, DialDragOptions } from '../types/style-dial.types';

export function useDialDrag({
  restRotation,
  detentAt,
  snap,
  onStep,
  onRelease,
  onLabelClick,
}: DialDragOptions) {
  const [dragRotation, setDragRotation] = useState<number>();
  const drag = useRef<DialDrag | null>(null);
  const spin = useRef<AnimationPlaybackControls | null>(null);
  const detent = useRef(0);

  const turnTo = (rotation: number) => {
    setDragRotation(rotation);
    const nextDetent = detentAt(rotation);
    const hasPassedDetent = nextDetent !== detent.current;
    if (!hasPassedDetent) return;
    onStep(Math.abs(nextDetent - detent.current), rotation);
    detent.current = nextDetent;
  };

  const settle = (rotation: number) => {
    spin.current = null;
    setDragRotation(undefined);
    onRelease(rotation);
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    spin.current?.stop();
    spin.current = null;
    const rotation = dragRotation ?? restRotation;
    detent.current = detentAt(rotation);
    drag.current = {
      lastAngle: pointerAngle(event),
      rotation,
      travelled: 0,
      labelIndex: labelIndexAt(event.target),
      velocity: 0,
      lastTime: event.timeStamp,
    };
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const current = drag.current;
    const angle = pointerAngle(event);
    if (!current || angle === undefined) return;
    const delta =
      current.lastAngle === undefined
        ? 0
        : shortestTurn(angle - current.lastAngle);
    const elapsed = Math.max(1, event.timeStamp - current.lastTime);
    current.velocity =
      dialFlick.smoothing * current.velocity +
      (1 - dialFlick.smoothing) * (delta / elapsed);
    current.lastTime = event.timeStamp;
    current.lastAngle = angle;
    current.travelled += Math.abs(delta);
    current.rotation += delta;
    turnTo(current.rotation);
  };

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const current = drag.current;
    drag.current = null;
    if (!current) return;
    const { labelIndex } = current;
    const isClick = current.travelled < dialClickTravelDegrees;
    if (isClick && labelIndex !== undefined) {
      settle(current.rotation);
      onLabelClick(labelIndex);
      return;
    }
    const isHeld =
      event.timeStamp - current.lastTime > dialFlick.heldMilliseconds;
    const velocity = isHeld ? 0 : current.velocity;
    const isFlick = Math.abs(velocity) > dialFlick.minDegreesPerMillisecond;
    if (!isFlick) {
      settle(current.rotation);
      return;
    }
    spin.current = spinDial({
      from: current.rotation,
      velocity,
      snap,
      onUpdate: turnTo,
      onComplete: settle,
    });
  };

  return {
    dragRotation,
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel: onPointerUp,
    },
  };
}

function labelIndexAt(target: EventTarget) {
  const label =
    target instanceof Element ? target.closest('[data-index]') : null;
  const index = label?.getAttribute('data-index') ?? undefined;
  return index === undefined ? undefined : Number(index);
}

function pointerAngle(event: PointerEvent<HTMLDivElement>) {
  const dial = event.currentTarget.getBoundingClientRect();
  const x = event.clientX - (dial.left + dial.width * centerRatio);
  const y = event.clientY - (dial.top + dial.height * centerRatio);
  const isInDeadZone = Math.hypot(x, y) < dialDeadZonePixels;
  if (isInDeadZone) return undefined;
  return Math.atan2(x, -y) * degreesPerRadian;
}

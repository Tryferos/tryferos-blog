import { bindDrag, dragThreshold } from '@ui-sdk/core';
import type { AnimationPlaybackControls } from 'motion/react';

import { dialFlick } from '../data/style-dial';
import type { DialDrag } from '../types/style-dial.types';
import { playDialTicks, pointerAngle, shortestTurn, spinDial } from './dial';

export function dragDial(el: HTMLElement, down: PointerEvent, drag: DialDrag) {
  let spin: AnimationPlaybackControls | null = null;
  let rotation = drag.from;
  let detent = drag.detentAt(rotation);
  let lastAngle = pointerAngle(el, down.clientX, down.clientY);
  let velocity = 0;
  let lastTime = down.timeStamp;
  let hasMoved = false;

  const follow = (next: number, event?: Event) => {
    drag.onTurn(next);
    const nextDetent = drag.detentAt(next);
    const hasPassedDetent = nextDetent !== detent;
    if (!hasPassedDetent) return;
    playDialTicks(Math.abs(nextDetent - detent));
    detent = nextDetent;
    drag.onDetent(nextDetent, event);
  };

  const settle = (at: number) => {
    spin = null;
    drag.onSettle(at);
  };

  const stopDrag = bindDrag(el, down, {
    threshold: dragThreshold,
    onMove: ({ x, y, event }) => {
      const angle = pointerAngle(el, x, y);
      if (angle === undefined) return;
      const delta =
        lastAngle === undefined ? 0 : shortestTurn(angle - lastAngle);
      const elapsed = Math.max(1, event.timeStamp - lastTime);
      velocity =
        dialFlick.smoothing * velocity +
        (1 - dialFlick.smoothing) * (delta / elapsed);
      lastTime = event.timeStamp;
      lastAngle = angle;
      hasMoved = true;
      rotation += delta;
      follow(rotation, event);
    },
    onEnd: (event, canceled) => {
      const isClick = !hasMoved && drag.isResting;
      if (isClick) return;
      const isHeld = event.timeStamp - lastTime > dialFlick.heldMilliseconds;
      const flick = canceled || isHeld ? 0 : velocity;
      const isFlick = Math.abs(flick) > dialFlick.minDegreesPerMillisecond;
      if (!isFlick) {
        settle(rotation);
        return;
      }
      spin = spinDial({
        from: rotation,
        velocity: flick,
        snap: next => drag.detentAt(next) * drag.stepDegrees,
        onUpdate: next => {
          follow(next);
        },
        onComplete: settle,
      });
    },
  });

  return () => {
    stopDrag();
    spin?.stop();
  };
}

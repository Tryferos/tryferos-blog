'use client';

import type { CSSProperties, PointerEvent } from 'react';

import { Input } from '@/components/ui/Input';
import { dialTickStaggerMilliseconds } from '@/data/motion.tokens';
import { playSound } from '@/lib/sounds';
import type { UiStyle } from '@/types/vocabulary.types';

import {
  centerRatio,
  degreesPerRadian,
  dialLabels,
  dialStartDegrees,
  dialSweepDegrees,
} from '../../data/style-dial';

type Props = {
  styles: UiStyle[];
  activeIndex: number;
  onSelect: (index: number) => void;
};

export function StyleDial({ styles, activeIndex, onSelect }: Props) {
  const lastIndex = styles.length - 1;
  const stepDegrees = dialSweepDegrees / lastIndex;
  const angleOf = (index: number) => dialStartDegrees + index * stepDegrees;
  const activeStyle = styles[activeIndex];
  const activeLabel =
    activeStyle === undefined ? undefined : dialLabels[activeStyle];

  const turnTo = (index: number) => {
    const target = Math.min(lastIndex, Math.max(0, index));
    const steps = Math.abs(target - activeIndex);
    const isAlreadyThere = steps === 0;
    if (isAlreadyThere) return;
    for (let step = 0; step < steps; step++)
      setTimeout(() => {
        playSound('dialTick');
      }, step * dialTickStaggerMilliseconds);
    onSelect(target);
  };

  const turnToPointer = (event: PointerEvent<HTMLDivElement>) => {
    const dial = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - (dial.left + dial.width * centerRatio);
    const y = event.clientY - (dial.top + dial.height * centerRatio);
    const pointerDegrees = Math.atan2(x, -y) * degreesPerRadian;
    turnTo(Math.round((pointerDegrees - dialStartDegrees) / stepDegrees));
  };

  const dialStyle: CSSProperties & Record<'--dial-rotation', string> = {
    '--dial-rotation': `${String(angleOf(activeIndex))}deg`,
  };

  return (
    <div
      className="style-dial"
      style={dialStyle}
      onPointerDown={event => {
        event.currentTarget.setPointerCapture(event.pointerId);
        turnToPointer(event);
      }}
      onPointerMove={event => {
        const isTurning = event.currentTarget.hasPointerCapture(
          event.pointerId,
        );
        if (isTurning) turnToPointer(event);
      }}
    >
      {styles.map((style, index) => {
        const isActive = index === activeIndex;
        const markStyle: CSSProperties & Record<'--dial-angle', string> = {
          '--dial-angle': `${String(angleOf(index))}deg`,
        };
        return (
          <span key={style}>
            <span
              data-part="dial-tick"
              data-active={isActive || undefined}
              style={markStyle}
            />
            <span
              data-part="dial-label"
              data-active={isActive || undefined}
              style={markStyle}
            >
              {dialLabels[style]}
            </span>
          </span>
        );
      })}
      <div data-part="dial-well">
        <div data-part="dial-knob">
          <span data-part="dial-indicator" />
        </div>
      </div>
      <Input
        type="range"
        className="sr-only"
        aria-label="UI style"
        aria-valuetext={activeLabel}
        min={0}
        max={lastIndex}
        step={1}
        value={activeIndex}
        onChange={event => {
          turnTo(Number(event.target.value));
        }}
      />
    </div>
  );
}

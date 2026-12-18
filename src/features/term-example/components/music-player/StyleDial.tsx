'use client';

import { useState } from 'react';
import type { CSSProperties } from 'react';

import { Input } from '@/components/ui/Input';
import type { UiStyle } from '@/types/vocabulary.types';

import { dialLabels, fullTurnDegrees } from '../../data/style-dial';
import { useDialDrag } from '../../hooks/useDialDrag';
import { playDialTicks, shortestTurn } from '../../lib/dial';
import { DialMarks } from './DialMarks';

type Props = {
  styles: UiStyle[];
  activeIndex: number;
  onSelect: (index: number) => void;
};

export function StyleDial({ styles, activeIndex, onSelect }: Props) {
  const count = styles.length;
  const stepDegrees = fullTurnDegrees / count;
  const angleOf = (index: number) => index * stepDegrees;
  const detentAt = (rotation: number) => Math.round(rotation / stepDegrees);
  const indexAt = (rotation: number) =>
    ((detentAt(rotation) % count) + count) % count;
  const [lastRotation, setLastRotation] = useState(angleOf(activeIndex));
  const restRotation =
    lastRotation +
    shortestTurn(angleOf(activeIndex) - (lastRotation % fullTurnDegrees));
  const activeStyle = styles[activeIndex];
  const activeLabel =
    activeStyle === undefined ? undefined : dialLabels[activeStyle];

  const turnTo = (index: number) => {
    const turn = shortestTurn(angleOf(index) - angleOf(activeIndex));
    const isAlreadyThere = turn === 0;
    if (isAlreadyThere) return;
    playDialTicks(Math.round(Math.abs(turn) / stepDegrees));
    setLastRotation(restRotation + turn);
    onSelect(index);
  };

  const { dragRotation, handlers } = useDialDrag({
    restRotation,
    detentAt,
    snap: rotation => detentAt(rotation) * stepDegrees,
    onStep: (steps, rotation) => {
      playDialTicks(steps);
      onSelect(indexAt(rotation));
    },
    onRelease: rotation => {
      setLastRotation(detentAt(rotation) * stepDegrees);
    },
    onLabelClick: turnTo,
  });
  const isDragging = dragRotation !== undefined;
  const dialStyle: CSSProperties & Record<'--dial-rotation', string> = {
    '--dial-rotation': `${String(dragRotation ?? restRotation)}deg`,
  };

  return (
    <div
      className="style-dial"
      data-dragging={isDragging || undefined}
      style={dialStyle}
      {...handlers}
    >
      <DialMarks styles={styles} activeIndex={activeIndex} angleOf={angleOf} />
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
        max={count - 1}
        step={1}
        value={activeIndex}
        onChange={event => {
          turnTo(Number(event.target.value));
        }}
      />
    </div>
  );
}

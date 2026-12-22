'use client';

import NumberFlow from '@number-flow/react';

import { sceneMotion } from '@/data/motion.tokens';

const millisecondsPerSecond = 1000;
const spinTiming = {
  duration: sceneMotion.quick * millisecondsPerSecond,
  easing: 'ease-out',
};

type Props = {
  value: number;
  digits: number;
};

export function DrumCounter({ value, digits }: Props) {
  return (
    <span className="drum-counter" aria-hidden>
      <NumberFlow
        value={value}
        format={{ minimumIntegerDigits: digits, useGrouping: false }}
        spinTiming={spinTiming}
      />
    </span>
  );
}

import NumberFlow from '@number-flow/react';
import { useMotionValueEvent, type MotionValue } from 'motion/react';
import { useState } from 'react';

import { sceneMotion } from '@/data/motion.tokens';

const millisecondsPerSecond = 1000;
const spinTiming = {
  duration: sceneMotion.quick * millisecondsPerSecond,
  easing: 'ease-out',
};
const secondsPerMinute = 60;
const pairFormat = { minimumIntegerDigits: 2, useGrouping: false };

type Props = { elapsedSeconds: MotionValue<number> };

export function SceneExampleTimer({ elapsedSeconds }: Props) {
  const [elapsed, setElapsed] = useState(0);
  useMotionValueEvent(elapsedSeconds, 'change', setElapsed);

  const minutes = Math.floor(elapsed / secondsPerMinute);
  const seconds = elapsed % secondsPerMinute;
  return (
    <time
      className="scene-timer"
      dateTime={`PT${String(elapsed)}S`}
      aria-label={`Elapsed time ${String(minutes)}:${String(seconds).padStart(pairFormat.minimumIntegerDigits, '0')}`}
    >
      <NumberFlow
        aria-hidden
        value={minutes}
        format={pairFormat}
        spinTiming={spinTiming}
      />
      <NumberFlow
        aria-hidden
        value={seconds}
        format={pairFormat}
        spinTiming={spinTiming}
      />
    </time>
  );
}

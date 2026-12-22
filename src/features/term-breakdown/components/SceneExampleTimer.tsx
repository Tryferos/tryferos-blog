import { useMotionValueEvent, type MotionValue } from 'motion/react';
import { useState } from 'react';

import { DrumCounter } from '@/components/shared/DrumCounter';

const secondsPerMinute = 60;
const pairDigits = 2;
const timerDigits = 4;
const minutesPlace = 100;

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
      aria-label={`Elapsed time ${String(minutes)}:${String(seconds).padStart(pairDigits, '0')}`}
    >
      <DrumCounter
        value={minutes * minutesPlace + seconds}
        digits={timerDigits}
      />
    </time>
  );
}

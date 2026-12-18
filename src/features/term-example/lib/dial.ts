import { dialTickStaggerMilliseconds } from '@/data/motion.tokens';
import { playSound } from '@/lib/sounds';

export function playDialTicks(steps: number) {
  for (let step = 0; step < steps; step++)
    setTimeout(() => {
      playSound('dialTick');
    }, step * dialTickStaggerMilliseconds);
}

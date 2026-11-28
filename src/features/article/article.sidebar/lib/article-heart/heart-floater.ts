import { randomFraction } from '@/lib/random-fraction';
import { heartFloater } from '@/data/motion.tokens';

const centeredOffset = 0.5;

export type Floater = { id: number; x: number };

let nextFloaterId = 0;

export function createFloater(): Floater {
  return {
    id: nextFloaterId++,
    x: (randomFraction() - centeredOffset) * heartFloater.spread,
  };
}

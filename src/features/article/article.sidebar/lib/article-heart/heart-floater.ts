import { randomFraction } from './heart-random';
import { heartFloater } from '@/data/motion.tokens';
import type { Floater } from '../../types/heart-floater.types';

const centeredOffset = 0.5;

let nextFloaterId = 0;

export function createFloater(): Floater {
  return {
    id: nextFloaterId++,
    x: (randomFraction() - centeredOffset) * heartFloater.spread,
  };
}

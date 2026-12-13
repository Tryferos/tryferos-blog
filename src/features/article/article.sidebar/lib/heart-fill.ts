import { heartsToFill } from '@/data/article-hearts.config';

const fillCurve = 1.6;
const firstTapFill = 0.35;

export function fillOf(taps: number) {
  const level = Math.min(taps, heartsToFill);
  const isEmpty = level === 0;
  if (isEmpty) return 0;
  const progress = 1 - (1 - level / heartsToFill) ** fillCurve;
  return firstTapFill + (1 - firstTapFill) * progress;
}

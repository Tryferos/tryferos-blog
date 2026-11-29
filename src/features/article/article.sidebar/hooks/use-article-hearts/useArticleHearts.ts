import { useSavedHearts } from './useSavedHearts';
import { useTapBatch } from './useTapBatch';
import { heartsToFill } from '@/data/article-hearts.config';

export function useArticleHearts(articleSlug: string) {
  const { saved, save } = useSavedHearts(articleSlug);
  const batch = useTapBatch(save);

  if (!saved) return null;

  const taps = saved.taps + batch.pendingTaps;

  return {
    taps,
    total: saved.total + batch.pendingTaps,
    isUntouched: taps === 0,
    tap: () => {
      const isFull = taps >= heartsToFill;
      if (!isFull) batch.add();
    },
  };
}

import { useSavedHearts } from './useSavedHearts';
import { useTapBatch } from './useTapBatch';
import { heartsToFill } from '@/data/article-hearts.config';

export function useArticleHearts(articleSlug: string) {
  const { saved, save } = useSavedHearts(articleSlug);
  const batch = useTapBatch(save);

  const isLoaded = saved !== undefined;
  const taps = (saved?.taps ?? 0) + batch.pendingTaps;
  const isFull = taps >= heartsToFill;

  return {
    isLoaded,
    taps,
    total: (saved?.total ?? 0) + batch.pendingTaps,
    isFull,
    isUntouched: isLoaded && taps === 0,
    tap: () => {
      const canTap = isLoaded && !isFull;
      if (canTap) batch.add();
    },
  };
}

export type ArticleHearts = ReturnType<typeof useArticleHearts>;

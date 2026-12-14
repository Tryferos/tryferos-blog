import { useSavedHearts } from './useSavedHearts';
import { useTapBatch } from './useTapBatch';
import { heartStatuses } from '../../data/heart.statuses';
import { heartsToFill } from '@/data/article-hearts.config';
import type { HeartStatus } from '../../types/heart-status.types';

const { loading, untouched, filling, full } = heartStatuses;
const tappableStatuses = new Set<HeartStatus>([untouched, filling]);

export function useArticleHearts(articleSlug: string) {
  const { saved, save } = useSavedHearts(articleSlug);
  const batch = useTapBatch(save);

  const taps = (saved?.taps ?? 0) + batch.pendingTaps;
  const status = statusOf(saved === undefined, taps);

  return {
    status,
    taps,
    total: (saved?.total ?? 0) + batch.pendingTaps,
    canTap: tappableStatuses.has(status),
    tap: batch.add,
  };
}

function statusOf(isLoading: boolean, taps: number): HeartStatus {
  const isUntouched = taps === 0;
  const isFull = taps >= heartsToFill;
  if (isLoading) return loading;
  if (isUntouched) return untouched;
  if (isFull) return full;
  return filling;
}

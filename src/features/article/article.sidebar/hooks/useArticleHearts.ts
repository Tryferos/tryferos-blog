import { api } from '@convex/_generated/api';
import { useMutation, useQuery } from 'convex/react';
import { useEffect, useEffectEvent, useRef, useState } from 'react';
import { toast } from 'sonner';

import { heartsToFill } from '@/data/article-hearts.config';
import { heartFlushDelayMilliseconds } from '@/data/motion.tokens';
import { useVisitorId } from '@/hooks/useVisitorId';

export function useArticleHearts(articleSlug: string) {
  const visitorId = useVisitorId();
  const saved = useQuery(
    api.articleHearts.get,
    visitorId ? { articleSlug, visitorId } : 'skip',
  );
  const addHearts = useMutation(api.articleHearts.add).withOptimisticUpdate(
    (store, args) => {
      const queryArgs = {
        articleSlug: args.articleSlug,
        visitorId: args.visitorId,
      };
      const current = store.getQuery(api.articleHearts.get, queryArgs);
      if (!current) return;
      const taps = Math.min(heartsToFill, current.taps + args.taps);
      store.setQuery(api.articleHearts.get, queryArgs, {
        total: current.total + taps - current.taps,
        taps,
      });
    },
  );
  const [pendingTaps, setPendingTaps] = useState(0);
  const pending = useRef(0);
  const timer = useRef<number>(undefined);

  function flush() {
    window.clearTimeout(timer.current);
    const taps = pending.current;
    const hasNothingToSend = taps === 0 || !visitorId;
    if (hasNothingToSend) return;
    pending.current = 0;
    setPendingTaps(0);
    addHearts({ articleSlug, visitorId, taps }).catch(() => {
      toast.error('Too many hearts at once. Try again in a moment.');
    });
  }

  const flushOnLeave = useEffectEvent(flush);

  useEffect(() => {
    const flushWhenHidden = () => {
      const isHidden = document.visibilityState === 'hidden';
      if (isHidden) flushOnLeave();
    };
    document.addEventListener('visibilitychange', flushWhenHidden);
    return () => {
      document.removeEventListener('visibilitychange', flushWhenHidden);
      flushOnLeave();
    };
  }, []);

  if (!saved) return null;

  const taps = saved.taps + pendingTaps;

  return {
    taps,
    total: saved.total + pendingTaps,
    isUntouched: taps === 0,
    tap: () => {
      const isFull = taps >= heartsToFill;
      if (isFull) return;
      pending.current += 1;
      setPendingTaps(pending.current);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(flush, heartFlushDelayMilliseconds);
    },
  };
}

import { api } from '@convex/_generated/api';
import { useMutation, useQuery } from 'convex/react';
import { toast } from 'sonner';

import { heartsToFill } from '@/data/article-hearts.config';
import { useVisitorId } from './useVisitorId';

export function useSavedHearts(slug: string) {
  const visitorId = useVisitorId();
  const saved = useQuery(
    api.articleHearts.get,
    visitorId === null ? 'skip' : { articleSlug: slug, visitorId },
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

  function save(taps: number) {
    if (visitorId === null) return;
    addHearts({ articleSlug: slug, visitorId, taps }).catch(() => {
      toast.error('Too many hearts at once. Try again in a moment.');
    });
  }

  return { saved, save };
}

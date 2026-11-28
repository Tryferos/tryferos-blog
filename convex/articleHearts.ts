import { MINUTE, RateLimiter } from '@convex-dev/rate-limiter';
import { NoOp } from 'convex-helpers/server/customFunctions';
import { zCustomMutation, zCustomQuery } from 'convex-helpers/server/zod4';
import * as z from 'zod';

import { heartsToFill } from '../src/data/article-hearts.config';
import { components } from './_generated/api';
import type { MutationCtx, QueryCtx } from './_generated/server';
import { mutation, query } from './_generated/server';

const zodQuery = zCustomQuery(query, NoOp);
const zodMutation = zCustomMutation(mutation, NoOp);

const rateLimiter = new RateLimiter(components.rateLimiter, {
  visitorHeartBatches: {
    kind: 'token bucket',
    rate: 60,
    period: MINUTE,
    capacity: 20,
  },
  allHeartBatches: {
    kind: 'fixed window',
    rate: 3000,
    period: MINUTE,
    shards: 8,
  },
});

const heartArgs = {
  articleSlug: z.string().min(1).max(200),
  visitorId: z.uuid(),
};

const heartState = z.object({
  total: z.number().int().nonnegative(),
  taps: z.number().int().min(0).max(heartsToFill),
});

function findVisitorHearts(
  ctx: QueryCtx,
  articleSlug: string,
  visitorId: string,
) {
  return ctx.db
    .query('articleHearts')
    .withIndex('by_articleSlug_and_visitorId', q =>
      q.eq('articleSlug', articleSlug).eq('visitorId', visitorId),
    )
    .unique();
}

function findTotal(ctx: QueryCtx, articleSlug: string) {
  return ctx.db
    .query('articleHeartTotals')
    .withIndex('by_articleSlug', q => q.eq('articleSlug', articleSlug))
    .unique();
}

type VisitorTaps = { articleSlug: string; visitorId: string; taps: number };

async function saveVisitorTaps(ctx: MutationCtx, visitorTaps: VisitorTaps) {
  const { articleSlug, visitorId, taps } = visitorTaps;
  const visitorHearts = await findVisitorHearts(ctx, articleSlug, visitorId);
  if (!visitorHearts) {
    await ctx.db.insert('articleHearts', { articleSlug, visitorId, taps });
    return;
  }
  const { _id: visitorHeartsId } = visitorHearts;
  await ctx.db.patch('articleHearts', visitorHeartsId, { taps });
}

async function addToTotal(ctx: MutationCtx, articleSlug: string, taps: number) {
  const articleTotal = await findTotal(ctx, articleSlug);
  if (!articleTotal) {
    await ctx.db.insert('articleHeartTotals', { articleSlug, total: taps });
    return taps;
  }
  const { _id: articleTotalId } = articleTotal;
  const total = articleTotal.total + taps;
  await ctx.db.patch('articleHeartTotals', articleTotalId, { total });
  return total;
}

export const get = zodQuery({
  args: heartArgs,
  returns: heartState,
  handler: async (ctx, { articleSlug, visitorId }) => {
    const [articleTotal, visitorHearts] = await Promise.all([
      findTotal(ctx, articleSlug),
      findVisitorHearts(ctx, articleSlug, visitorId),
    ]);
    return {
      total: articleTotal?.total ?? 0,
      taps: visitorHearts?.taps ?? 0,
    };
  },
});

export const add = zodMutation({
  args: { ...heartArgs, taps: z.number().int().min(1).max(heartsToFill) },
  returns: heartState,
  handler: async (ctx, { articleSlug, visitorId, taps }) => {
    await rateLimiter.limit(ctx, 'visitorHeartBatches', {
      key: visitorId,
      throws: true,
    });
    await rateLimiter.limit(ctx, 'allHeartBatches', { throws: true });
    const visitorHearts = await findVisitorHearts(ctx, articleSlug, visitorId);
    const previousTaps = visitorHearts?.taps ?? 0;
    const nextTaps = Math.min(heartsToFill, previousTaps + taps);
    const addedTaps = nextTaps - previousTaps;
    const isAlreadyFull = addedTaps === 0;
    if (isAlreadyFull) {
      const articleTotal = await findTotal(ctx, articleSlug);
      return { total: articleTotal?.total ?? 0, taps: previousTaps };
    }
    await saveVisitorTaps(ctx, { articleSlug, visitorId, taps: nextTaps });
    const total = await addToTotal(ctx, articleSlug, addedTaps);
    return { total, taps: nextTaps };
  },
});

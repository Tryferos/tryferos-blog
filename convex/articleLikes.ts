import { MINUTE, RateLimiter } from '@convex-dev/rate-limiter';
import { NoOp } from 'convex-helpers/server/customFunctions';
import { zCustomMutation, zCustomQuery } from 'convex-helpers/server/zod4';
import * as z from 'zod';

import { components } from './_generated/api';
import type { MutationCtx, QueryCtx } from './_generated/server';
import { mutation, query } from './_generated/server';

const zodQuery = zCustomQuery(query, NoOp);
const zodMutation = zCustomMutation(mutation, NoOp);

const rateLimiter = new RateLimiter(components.rateLimiter, {
  visitorLikeToggle: {
    kind: 'token bucket',
    rate: 10,
    period: MINUTE,
    capacity: 5,
  },
  allLikeToggles: {
    kind: 'fixed window',
    rate: 600,
    period: MINUTE,
    shards: 4,
  },
});

const likeArgs = {
  articleSlug: z.string().min(1).max(200),
  visitorId: z.uuid(),
};

const likeState = z.object({
  count: z.number().int().nonnegative(),
  isLiked: z.boolean(),
});

function findLike(ctx: QueryCtx, articleSlug: string, visitorId: string) {
  return ctx.db
    .query('articleLikes')
    .withIndex('by_articleSlug_and_visitorId', q =>
      q.eq('articleSlug', articleSlug).eq('visitorId', visitorId),
    )
    .unique();
}

function findCount(ctx: QueryCtx, articleSlug: string) {
  return ctx.db
    .query('articleLikeCounts')
    .withIndex('by_articleSlug', q => q.eq('articleSlug', articleSlug))
    .unique();
}

async function changeCount(
  ctx: MutationCtx,
  articleSlug: string,
  delta: number,
) {
  const counter = await findCount(ctx, articleSlug);
  if (!counter) {
    await ctx.db.insert('articleLikeCounts', { articleSlug, count: delta });
    return delta;
  }
  const { _id: counterId } = counter;
  const count = Math.max(0, counter.count + delta);
  await ctx.db.patch('articleLikeCounts', counterId, { count });
  return count;
}

export const get = zodQuery({
  args: likeArgs,
  returns: likeState,
  handler: async (ctx, { articleSlug, visitorId }) => {
    const [counter, like] = await Promise.all([
      findCount(ctx, articleSlug),
      findLike(ctx, articleSlug, visitorId),
    ]);
    return { count: counter?.count ?? 0, isLiked: like !== null };
  },
});

export const toggle = zodMutation({
  args: likeArgs,
  returns: likeState,
  handler: async (ctx, { articleSlug, visitorId }) => {
    await rateLimiter.limit(ctx, 'visitorLikeToggle', {
      key: visitorId,
      throws: true,
    });
    await rateLimiter.limit(ctx, 'allLikeToggles', { throws: true });
    const like = await findLike(ctx, articleSlug, visitorId);
    if (like) {
      const { _id: likeId } = like;
      await ctx.db.delete('articleLikes', likeId);
      return { count: await changeCount(ctx, articleSlug, -1), isLiked: false };
    }
    await ctx.db.insert('articleLikes', { articleSlug, visitorId });
    return { count: await changeCount(ctx, articleSlug, 1), isLiked: true };
  },
});

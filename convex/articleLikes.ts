import { v } from 'convex/values';

import type { MutationCtx, QueryCtx } from './_generated/server';
import { mutation, query } from './_generated/server';

const maxSlugLength = 200;
const maxVisitorIdLength = 64;

const likeArgs = { articleSlug: v.string(), visitorId: v.string() };

const likeStateValidator = v.object({
  count: v.number(),
  isLiked: v.boolean(),
});

function assertValidArgs(articleSlug: string, visitorId: string) {
  const isSlugValid =
    articleSlug.length > 0 && articleSlug.length <= maxSlugLength;
  const isVisitorIdValid =
    visitorId.length > 0 && visitorId.length <= maxVisitorIdLength;
  if (!isSlugValid || !isVisitorIdValid) {
    throw new Error('Invalid article like arguments');
  }
}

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

export const get = query({
  args: likeArgs,
  returns: likeStateValidator,
  handler: async (ctx, { articleSlug, visitorId }) => {
    assertValidArgs(articleSlug, visitorId);
    const [counter, like] = await Promise.all([
      findCount(ctx, articleSlug),
      findLike(ctx, articleSlug, visitorId),
    ]);
    return { count: counter?.count ?? 0, isLiked: like !== null };
  },
});

export const toggle = mutation({
  args: likeArgs,
  returns: likeStateValidator,
  handler: async (ctx, { articleSlug, visitorId }) => {
    assertValidArgs(articleSlug, visitorId);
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

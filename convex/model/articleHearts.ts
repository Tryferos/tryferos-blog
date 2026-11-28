import { heartsToFill } from '../../src/data/article-hearts.config';
import type { MutationCtx, QueryCtx } from '../_generated/server';

type VisitorArticle = { articleSlug: string; visitorId: string };
type VisitorTaps = VisitorArticle & { taps: number };

function findVisitorHearts(ctx: QueryCtx, visitorArticle: VisitorArticle) {
  const { articleSlug, visitorId } = visitorArticle;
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

async function saveVisitorTaps(ctx: MutationCtx, visitorTaps: VisitorTaps) {
  const { articleSlug, visitorId, taps } = visitorTaps;
  const visitorHearts = await findVisitorHearts(ctx, visitorTaps);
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

export async function heartState(
  ctx: QueryCtx,
  visitorArticle: VisitorArticle,
) {
  const [articleTotal, visitorHearts] = await Promise.all([
    findTotal(ctx, visitorArticle.articleSlug),
    findVisitorHearts(ctx, visitorArticle),
  ]);
  return {
    total: articleTotal?.total ?? 0,
    taps: visitorHearts?.taps ?? 0,
  };
}

export async function addTaps(ctx: MutationCtx, visitorTaps: VisitorTaps) {
  const { articleSlug, visitorId, taps } = visitorTaps;
  const visitorHearts = await findVisitorHearts(ctx, visitorTaps);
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
}

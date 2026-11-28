import { defineSchema, defineTable } from 'convex/server';
import { v } from 'convex/values';

export default defineSchema({
  articleHearts: defineTable({
    articleSlug: v.string(),
    visitorId: v.string(),
    taps: v.number(),
  }).index('by_articleSlug_and_visitorId', ['articleSlug', 'visitorId']),
  articleHeartTotals: defineTable({
    articleSlug: v.string(),
    total: v.number(),
  }).index('by_articleSlug', ['articleSlug']),
});

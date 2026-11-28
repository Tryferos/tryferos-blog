import { defineSchema, defineTable } from 'convex/server';
import { v } from 'convex/values';

export default defineSchema({
  articleLikes: defineTable({
    articleSlug: v.string(),
    visitorId: v.string(),
  }).index('by_articleSlug_and_visitorId', ['articleSlug', 'visitorId']),
  articleLikeCounts: defineTable({
    articleSlug: v.string(),
    count: v.number(),
  }).index('by_articleSlug', ['articleSlug']),
});

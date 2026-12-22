import rateLimiter from '@convex-dev/rate-limiter/convex.config.js';
import { defineApp } from 'convex/server';
import { v } from 'convex/values';

const app = defineApp({
  env: { RELAXED_LETTER_LIMITS: v.optional(v.literal('true')) },
});
app.use(rateLimiter);

export default app;

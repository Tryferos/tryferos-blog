import * as z from 'zod';

import { heartsToFill } from '../../src/data/article-hearts.config';

export const heartArgs = {
  articleSlug: z.string().min(1).max(200),
  visitorId: z.uuid(),
};

export const tapBatch = z.number().int().min(1).max(heartsToFill);

export const heartState = z.object({
  total: z.number().int().nonnegative(),
  taps: z.number().int().min(0).max(heartsToFill),
});

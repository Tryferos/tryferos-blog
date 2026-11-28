import { MINUTE, RateLimiter } from '@convex-dev/rate-limiter';

import { components } from '../_generated/api';

export const rateLimiter = new RateLimiter(components.rateLimiter, {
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

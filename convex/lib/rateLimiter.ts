import { HOUR, MINUTE, RateLimiter } from '@convex-dev/rate-limiter';

import { components } from '../_generated/api';
import { env } from '../_generated/server';

const isRelaxed = env.RELAXED_LETTER_LIMITS !== undefined;
const lettersPerHour = isRelaxed
  ? { sender: 1000, all: 1000 }
  : { sender: 5, all: 30 };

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
  senderContactLetters: {
    kind: 'fixed window',
    rate: lettersPerHour.sender,
    period: HOUR,
  },
  allContactLetters: {
    kind: 'fixed window',
    rate: lettersPerHour.all,
    period: HOUR,
  },
});

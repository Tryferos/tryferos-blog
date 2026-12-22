import * as z from 'zod';

import { zodMutation } from './lib/functions';
import { rateLimiter } from './lib/rateLimiter';

export const reserveDelivery = zodMutation({
  args: { senderEmail: z.email() },
  returns: z.null(),
  handler: async (ctx, { senderEmail }) => {
    await rateLimiter.limit(ctx, 'senderContactLetters', {
      key: senderEmail.toLowerCase(),
      throws: true,
    });
    await rateLimiter.limit(ctx, 'allContactLetters', { throws: true });
    return null;
  },
});

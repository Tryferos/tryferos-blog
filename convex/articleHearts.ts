import { zodMutation, zodQuery } from './lib/functions';
import { rateLimiter } from './lib/rateLimiter';
import * as articleHeartsModel from './model/articleHearts';
import { heartArgs, heartState, tapBatch } from './validators/articleHearts';

export const get = zodQuery({
  args: heartArgs,
  returns: heartState,
  handler: (ctx, args) => articleHeartsModel.heartState(ctx, args),
});

export const add = zodMutation({
  args: { ...heartArgs, taps: tapBatch },
  returns: heartState,
  handler: async (ctx, args) => {
    await rateLimiter.limit(ctx, 'visitorHeartBatches', {
      key: args.visitorId,
      throws: true,
    });
    await rateLimiter.limit(ctx, 'allHeartBatches', { throws: true });
    return articleHeartsModel.addTaps(ctx, args);
  },
});

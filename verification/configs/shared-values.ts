// WHY: Durations and environment variables read all over the app drift apart and fail in places that are hard to trace.
// SOLVES: Allows duration numbers only in the motion tokens. Environment variables are read only in src/data/environment.ts, the default of the maintaining preset.
import { defineConfig } from 'oxlint';

export default defineConfig({
  jsPlugins: ['@tstr/linter'],
  rules: {
    'tstr/no-literal-duration': [
      'error',
      { allowedFiles: ['src/data/motion.tokens.ts'] },
    ],
  },
});

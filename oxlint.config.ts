import { tstr } from '@tstr/linter/oxlint';
import { defineConfig } from 'oxlint';
import { designSystem } from './verification/configs/design-system.ts';
import { layout } from './verification/layout.ts';

export default defineConfig(
  tstr({
    layout,
    ignorePatterns: ['.agents/**', '.claude/**'],
    designSystem,
    maintaining: {
      'no-literal-duration': { allowedFiles: ['src/data/motion.tokens.ts'] },
      'no-literal-offset': { allowedFiles: ['src/data/motion.tokens.ts'] },
      'preferred-apis': {
        preferred: [
          {
            kind: 'import',
            from: 'posthog-js',
            use: 'Use `track` from `@/lib/analytics`.',
            allowedFiles: ['src/lib/analytics.ts'],
          },
        ],
      },
    },
    meta: {
      'root-config-without-rules': {
        bannedKeys: ['rules', 'overrides', 'jsPlugins'],
      },
    },
    structure: { 'module-boundaries': { allowUnlayered: false } },
    types: {
      'no-utility-types': { banned: ['Omit', 'Exclude', 'Extract'] },
    },
  }),
);

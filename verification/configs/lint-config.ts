// WHY: Rules written straight into oxlint.config.ts lose the WHY and SOLVES that explain them, and the next rule lands there too.
// SOLVES: Keeps oxlint.config.ts to plugins, options and extends, so every rule lives in a preset or in a config in verification/configs/.
import { defineConfig } from 'oxlint';

export default defineConfig({
  jsPlugins: ['@tstr/linter'],
  rules: {
    'tstr/root-config-without-rules': [
      'error',
      { bannedKeys: ['rules', 'overrides', 'jsPlugins'] },
    ],
  },
});

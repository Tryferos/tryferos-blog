// WHY: tstr/no-side-effect-imports in the explicit-behavior preset already requires every import to bind a name, except stylesheets.
// SOLVES: Turns off oxlint's own version, which the suspicious category enables without the stylesheet exception.
import { defineConfig } from 'oxlint';

export default defineConfig({
  overrides: [
    {
      files: ['**/*'],
      plugins: ['import'],
      rules: { 'import/no-unassigned-import': 'off' },
    },
  ],
});

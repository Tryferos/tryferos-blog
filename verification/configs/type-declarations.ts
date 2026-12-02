// WHY: The strict-types preset leaves the choice between type and interface to the project, and props-above-component only reads type aliases.
// SOLVES: Declares every object type with type.
import { defineConfig } from 'oxlint';

export default defineConfig({
  overrides: [
    {
      files: ['src/**/*.{ts,tsx}'],
      plugins: ['typescript'],
      rules: { 'typescript/consistent-type-definitions': ['error', 'type'] },
    },
  ],
});

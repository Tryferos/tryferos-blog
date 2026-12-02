// WHY: components/ui and its helpers in lib hold shadcn code, which follows shadcn's shape, styling and typing rather than the app's conventions.
// SOLVES: Keeps shadcn code flexible by turning off the app's style, structure, strictness and size rules there, while correctness checks, unknown Tailwind classes and module boundaries still apply.
import { strictTypes } from '@tstr/linter/oxlint/strict-types';
import { defineConfig } from 'oxlint';

const shadcnFiles = [
  'src/components/ui/**',
  'src/lib/code-block/highlighter.tsx',
  'src/hooks/useHighlightedCode.ts',
  'src/hooks/useIsMobile.ts',
];

const strictTypesOff = Object.fromEntries(
  Object.keys(strictTypes.rules ?? {}).map(rule => [rule, 'off' as const]),
);

export default defineConfig({
  overrides: [
    {
      files: shadcnFiles,
      jsPlugins: [
        'eslint-plugin-project-structure',
        'eslint-plugin-sonarjs',
        '@shadcn/lint',
        '@tstr/linter',
      ],
      rules: {
        ...strictTypesOff,
        'no-unused-vars': 'error',
        'typescript/consistent-return': 'off',
        'project-structure/file-composition': 'off',
        'tstr/identifier-casing': 'off',
        'tstr/no-type-casts': 'off',
        'tstr/no-utility-types': 'off',
        'shadcn/no-restyle': 'off',
        'shadcn/no-arbitrary-values': 'off',
        'shadcn/no-inline-styles': 'off',
        'shadcn/require-static-classes': 'off',
        'no-restricted-imports': 'off',
        complexity: 'off',
        'sonarjs/cognitive-complexity': 'off',
        'max-lines': 'off',
        'max-lines-per-function': 'off',
        'no-nested-ternary': 'off',
        'no-param-reassign': 'off',
        'no-shadow': 'off',
        'no-underscore-dangle': 'off',
        'react/no-unstable-nested-components': 'off',
        'react/set-state-in-effect': 'off',
        'jsx-a11y/prefer-tag-over-role': 'off',
        'jsx-a11y/no-noninteractive-tabindex': 'off',
        'jsx-a11y/no-noninteractive-element-interactions': 'off',
        'jsx-a11y/click-events-have-key-events': 'off',
        'jsx-a11y/anchor-has-content': 'off',
      },
    },
    {
      files: ['src/components/ui/**'],
      jsPlugins: ['@tstr/linter'],
      rules: { 'no-magic-numbers': 'off', 'tstr/no-literal-duration': 'off' },
    },
  ],
});

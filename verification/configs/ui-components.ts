// WHY: components/ui and its helpers in lib hold shadcn code, which follows shadcn's shape, styling and typing rather than the app's conventions.
// SOLVES: Keeps shadcn code flexible by turning off the app's style, structure, strictness and size rules there, while correctness checks, unknown Tailwind classes and module boundaries still apply.
import { modularCode } from '@tstr/linter/oxlint/modular-code';
import { namedValues } from '@tstr/linter/oxlint/named-values';
import { naming } from '@tstr/linter/oxlint/naming';
import { reactCompiler } from '@tstr/linter/oxlint/react-compiler';
import { strictTypes } from '@tstr/linter/oxlint/strict-types';
import { types } from '@tstr/linter/oxlint/types';
import { vendored } from '@tstr/linter/oxlint/vendored';
import { defineConfig } from 'oxlint';
import { layout } from '../layout.ts';

const shadcnFiles = layout.vendored ?? [];

export default defineConfig({
  extends: [
    vendored(layout, [
      strictTypes(),
      types(),
      naming(),
      modularCode(),
      namedValues(),
      reactCompiler(),
    ]),
  ],
  overrides: [
    {
      files: shadcnFiles.flatMap(entry => [`src/${entry}`, `src/${entry}/**`]),
      jsPlugins: ['@shadcn/lint', '@tstr/linter'],
      rules: {
        'no-unused-vars': 'error',
        'typescript/consistent-return': 'off',
        'shadcn/no-restyle': 'off',
        'shadcn/no-arbitrary-values': 'off',
        'shadcn/no-inline-styles': 'off',
        'shadcn/require-static-classes': 'off',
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
      rules: { 'tstr/no-literal-duration': 'off' },
    },
  ],
});

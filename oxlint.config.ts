import { components } from '@tstr/linter/oxlint/components';
import { explicitBehavior } from '@tstr/linter/oxlint/explicit-behavior';
import { maintaining } from '@tstr/linter/oxlint/maintaining';
import { meta } from '@tstr/linter/oxlint/meta';
import { models } from '@tstr/linter/oxlint/models';
import { modernSyntax } from '@tstr/linter/oxlint/modern-syntax';
import { modularCode } from '@tstr/linter/oxlint/modular-code';
import { namedValues } from '@tstr/linter/oxlint/named-values';
import { naming } from '@tstr/linter/oxlint/naming';
import { reactCompiler } from '@tstr/linter/oxlint/react-compiler';
import { strictTypes } from '@tstr/linter/oxlint/strict-types';
import { structure } from '@tstr/linter/oxlint/structure';
import { types } from '@tstr/linter/oxlint/types';
import { defineConfig } from 'oxlint';
import componentFileNames from './verification/configs/component-file-names.ts';
import designSystem from './verification/configs/design-system.ts';
import jsxRuntime from './verification/configs/jsx-runtime.ts';
import moduleBoundaries from './verification/configs/module-boundaries.ts';
import sideEffectImports from './verification/configs/side-effect-imports.ts';
import typeDeclarations from './verification/configs/type-declarations.ts';
import uiComponents from './verification/configs/ui-components.ts';

export default defineConfig({
  plugins: ['typescript', 'react', 'nextjs', 'jsx-a11y', 'import', 'unicorn'],
  categories: { correctness: 'error', suspicious: 'warn' },
  env: { browser: true, node: true },
  options: { reportUnusedDisableDirectives: 'warn' },
  ignorePatterns: [
    '.agents/**',
    '.claude/**',
    'next-env.d.ts',
    'convex/_generated/**',
  ],
  extends: [
    components(),
    designSystem,
    explicitBehavior(),
    maintaining({
      'no-literal-duration': { allowedFiles: ['src/data/motion.tokens.ts'] },
    }),
    meta({
      'root-config-without-rules': {
        bannedKeys: ['rules', 'overrides', 'jsPlugins'],
      },
    }),
    models(),
    modernSyntax(),
    modularCode(),
    namedValues(),
    naming(),
    reactCompiler(),
    strictTypes(),
    structure(),
    types(),
    jsxRuntime,
    sideEffectImports,
    typeDeclarations,
    componentFileNames,
    moduleBoundaries,
    uiComponents,
  ],
});

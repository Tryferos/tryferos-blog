import { components } from '@tstr/linter/oxlint/components';
import { designSystem } from '@tstr/linter/oxlint/design-system';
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
import { types } from '@tstr/linter/oxlint/types';
import { defineConfig } from 'oxlint';
import componentFileNames from './verification/configs/component-file-names.ts';
import concernFolders from './verification/configs/concern-folders.ts';
import designSystemContracts from './verification/configs/design-system.ts';
import jsxRuntime from './verification/configs/jsx-runtime.ts';
import lintConfig from './verification/configs/lint-config.ts';
import moduleBoundaries from './verification/configs/module-boundaries.ts';
import sharedValues from './verification/configs/shared-values.ts';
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
    components,
    designSystem,
    explicitBehavior,
    maintaining,
    meta,
    models,
    modernSyntax,
    modularCode,
    namedValues,
    naming,
    reactCompiler,
    strictTypes,
    types,
    jsxRuntime,
    sideEffectImports,
    lintConfig,
    typeDeclarations,
    sharedValues,
    concernFolders,
    designSystemContracts,
    componentFileNames,
    moduleBoundaries,
    uiComponents,
  ],
});

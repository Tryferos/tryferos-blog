import type { Plugin } from '@oxlint/plugins';
import { sharedComponentNames } from '../custom-rules/shared-component-names.ts';

export default {
  meta: { name: 'components' },
  rules: { 'shared-component-names': sharedComponentNames },
} satisfies Plugin;

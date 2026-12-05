import { defineLayout } from '@tstr/linter/layout';

export const layout = defineLayout({
  vendored: [
    'components/ui',
    'lib/highlighter.tsx',
    'hooks/useHighlightedCode.ts',
    'hooks/useIsMobile.ts',
  ],
  layers: [
    {
      name: 'shared',
      paths: ['content', 'data', 'hooks', 'lib', 'models', 'types'],
    },
    { name: 'ui', paths: ['components/ui'] },
    { name: 'components', paths: ['components', 'mdx-components.tsx'] },
    {
      name: 'features',
      paths: ['features/*'],
      isolated: true,
      entryExports: ['{Module}Screen', '{Module}'],
    },
    { name: 'app', paths: ['app'] },
  ],
});

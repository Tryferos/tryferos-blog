// WHY: Pages that pick their own colors, sizes and one-off values drift away from the theme in globals.css.
// SOLVES: Lets components/ui own the look of its components, so app code may only place them, sizes icons with classes and points scrolling content to this app's ScrollArea.
import { defineConfig } from 'oxlint';

export default defineConfig({
  overrides: [
    {
      files: ['src/**/*.{ts,tsx}'],
      jsPlugins: ['@shadcn/lint', '@tstr/linter'],
      rules: {
        'shadcn/no-restyle': [
          'error',
          {
            allow: ['layout'],
            componentImports: [
              '^@/components/ui(/|$)',
              '^@/components/shared/(Row|Column)$',
            ],
            contracts: [
              {
                pattern: '^(Row|Column)$',
                allow: ['layout'],
                message: {
                  spacing:
                    'Set the space between children with the gap prop: none, xs (gap-1), sm (gap-2), md (gap-4), lg (gap-8), xl (gap-12) or 2xl (gap-16).',
                },
              },
            ],
          },
        ],
        'react/forbid-component-props': [
          'error',
          {
            forbid: [
              {
                propName: 'size',
                disallowedForPatterns: ['Icon*', '*Icon'],
                message:
                  'Size icons with a size-* class, like className="size-5", not a size prop.',
              },
            ],
          },
        ],
        'tstr/scroll-area-only': [
          'error',
          { importPath: '@/components/ui/ScrollArea' },
        ],
      },
    },
  ],
});

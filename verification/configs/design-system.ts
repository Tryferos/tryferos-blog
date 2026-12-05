// WHY: Pages that pick their own colors, sizes and one-off values drift away from the theme in globals.css.
// SOLVES: Lets components/ui own the look of its components, so app code may only place them, and points icon-only buttons to this app's IconButton, scrolling content to its ScrollArea and dividers to its Separator.
import { designSystem } from '@tstr/linter/oxlint/design-system';
import { defineConfig } from 'oxlint';
import { layout } from '../layout.ts';

export default defineConfig({
  extends: [
    designSystem({
      layout,
      'no-restyle': {
        allow: ['layout'],
        componentImports: [
          '^@/components/ui(/|$)',
          '^@/components/shared/(Row|Column|IconButton)$',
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
      'icon-button-tooltip': {
        hint: 'Use IconButton from @/components/shared/IconButton.',
      },
      'classes-to-component': {
        replacements: [
          {
            classes: ['overflow-{x-,y-,}{auto,scroll}'],
            component: 'ScrollArea',
            importPath: '@/components/ui/ScrollArea',
          },
          {
            classes: ['border-{t,b}', 'border-{t,b}-*'],
            component: 'Separator',
            importPath: '@/components/ui/Separator',
          },
        ],
      },
    }),
  ],
});

import type { Term } from '@/types/vocabulary.types';

export const componentTerms: Term[] = [
  {
    name: 'Design tokens',
    meaning: 'Named values for colour, space, type and radius.',
  },
  {
    name: 'Component variants',
    meaning: 'Same component in a few styles: primary, secondary, ghost.',
  },
  {
    name: 'Interaction states',
    meaning: 'Default, hover, focus, active and disabled.',
  },
  {
    name: 'Empty states',
    meaning: 'What a screen shows before there is any data.',
  },
  {
    name: 'Loading states / skeleton screens',
    meaning: 'Grey placeholders shaped like the coming content.',
  },
  {
    name: 'Error states',
    meaning: 'Showing what went wrong, where, and how to fix it.',
  },
  {
    name: 'Success states',
    meaning: 'Confirming an action worked.',
  },
  {
    name: 'Overflow / long-content states',
    meaning: 'What happens with very long names, lists or numbers.',
  },
  {
    name: 'Button hierarchy',
    meaning: 'One primary action, quieter secondary ones.',
  },
  {
    name: 'Touch targets (44pt)',
    meaning: 'Tap areas at least 44×44pt, even if the icon is small.',
  },
  {
    name: 'Focus rings',
    meaning: 'A clear outline on whatever the keyboard is on.',
  },
  {
    name: 'Inline validation',
    meaning: 'Checking input as the person types or leaves the field.',
  },
  {
    name: 'Input masks',
    meaning: 'A field that formats as you type.',
  },
  {
    name: 'Toasts / snackbars',
    meaning: 'Brief messages that appear and leave on their own.',
  },
  {
    name: 'Modals / sheets / drawers / popovers',
    meaning: 'Overlays: centred, from the bottom, from the side, or attached.',
  },
  {
    name: 'Tooltips',
    meaning: 'A short label shown on hover or focus.',
  },
  {
    name: 'Command palette',
    meaning: 'A ⌘K search box that runs any action.',
  },
  {
    name: 'Segmented controls / tabs',
    meaning: 'Mutually exclusive options in one row.',
  },
  {
    name: 'Combobox / typeahead',
    meaning: 'An input that suggests matches as you type.',
  },
  {
    name: 'Stepper / wizard',
    meaning: 'A task broken into numbered steps.',
  },
  {
    name: 'Chips / badges / tags',
    meaning: 'Small labels for status, filters or categories.',
  },
  {
    name: 'Data tables',
    meaning: 'Rows and columns, sortable, aligned by type.',
  },
  {
    name: 'Pagination / infinite scroll',
    meaning: 'Splitting long lists into pages, or loading as you scroll.',
  },
  {
    name: 'Avatars / fallbacks',
    meaning: 'Profile images, with initials when there is none.',
  },
  {
    name: 'Icon stroke weight / icon grid',
    meaning: 'Icons drawn on one grid with one stroke width.',
  },
];

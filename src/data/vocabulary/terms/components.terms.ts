import type { Term } from '@/types/vocabulary.types';

export const componentTerms: Term[] = [
  {
    name: 'Design tokens',
    meaning: 'Named values for colour, space, type and radius.',
  },
  {
    name: 'Component variants',
    meaning: 'Variations of one component, like primary and secondary buttons.',
  },
  {
    name: 'Interaction states',
    meaning: 'Show default, hover, focus, pressed and disabled states.',
  },
  {
    name: 'Empty states',
    meaning: 'Show why a view is empty and what someone can do next.',
  },
  {
    name: 'Loading states / skeleton screens',
    meaning: 'A skeleton previews the layout while data arrives.',
  },
  {
    name: 'Progress indicators',
    meaning:
      'Show how much work is done or signal that work is still in progress.',
  },
  {
    name: 'Error states',
    related: { section: 'design', id: 'copy-error-messages' },
    meaning: 'Showing what went wrong, where, and how to fix it.',
  },
  { name: 'Success states', meaning: 'Confirming an action worked.' },
  {
    name: 'Overflow / long-content states',
    meaning: 'What happens with very long names, lists or numbers.',
  },
  {
    name: 'System status',
    meaning:
      'Show whether changes are saving, saved or waiting for retry. Keep unsaved edits available.',
  },
  {
    id: 'motion-optimistic-ui',
    name: 'Optimistic UI',
    meaning:
      'Show the expected result immediately, then reconcile it with the server.',
  },
  {
    id: 'motion-undo-over-confirm',
    name: 'Undo and confirmation',
    meaning: 'Ask before a risky action or let people reverse it afterwards.',
  },
  {
    aliases: ['ux-principles-zeigarnik-effect'],
    name: 'Saved progress / resume',
    meaning: 'Save a draft and reopen it where the person left off.',
  },
  {
    name: 'Toasts / snackbars',
    meaning: 'Brief feedback that may include an action like Undo.',
  },
  {
    name: 'Persistent alert / banner',
    meaning: 'Keep a message visible while it applies, like an offline notice.',
  },
  {
    id: 'components-modals-sheets-drawers-popovers',
    name: 'Modal vs non-modal dialogs',
    meaning:
      'A modal blocks the rest of the page. A non-modal dialog leaves it usable.',
  },
  {
    name: 'Alert dialog',
    meaning:
      'A dialog that pauses work for a decision, like discarding changes.',
  },
  {
    name: 'Sheets and drawers',
    meaning: 'A sheet opens over content. A drawer slides in from an edge.',
  },
  {
    name: 'Popover vs hover card',
    meaning:
      'A popover opens on request. A hover card previews content on hover or focus.',
  },
  { name: 'Tooltips', meaning: 'A short label shown on hover or focus.' },
  {
    name: 'Command palette',
    meaning:
      'A searchable list of actions opened with a button or shortcut such as ⌘K.',
  },
  {
    name: 'Segmented controls / tabs',
    meaning:
      'Tabs switch panels. Segmented controls pick between related options.',
  },
  {
    name: 'Chips / badges / tags',
    meaning: 'Remove a filter chip, read a count badge or scan a category tag.',
  },
  {
    name: 'Data tables',
    meaning: 'Rows and columns with clear headers.',
  },
  {
    name: 'Sorting, row selection and bulk actions',
    meaning: 'Sort by a column, select rows and act on them together.',
  },
  {
    id: 'components-pagination-infinite-scroll',
    name: 'Pagination vs load more vs infinite scroll',
    meaning:
      'Jump to a page, request another batch or load more as you scroll.',
  },
  {
    name: 'Avatars / fallbacks',
    meaning: 'Profile images, with initials when there is none.',
  },
  {
    aliases: ['polish-pixel-snapping'],
    name: 'Icon stroke weight / icon grid',
    meaning: 'Use a shared grid and consistent stroke widths to align icons.',
  },
  {
    name: 'Carousel',
    meaning: 'Browse a sequence of slides with previous and next controls.',
  },
];

import type { Term } from '@/types/vocabulary.types';

export const componentTerms: Term[] = [
  {
    name: 'Design tokens',
    meaning: 'Named values for colour, space, type and radius.',
  },
  {
    name: 'Component variants',
    meaning:
      'Different versions of one component, such as primary, secondary and ghost buttons.',
  },
  {
    name: 'Interaction states',
    meaning:
      'Show default, hover, focus, pressed and disabled states. A selected item stays selected after release. Fields can also be read-only, busy or invalid.',
  },
  {
    name: 'Empty states',
    meaning:
      'First use can invite creation. A cleared list can offer undo, no matches can offer a reset and restricted content can offer a way to request access.',
  },
  {
    name: 'Loading states / skeleton screens',
    meaning:
      'A skeleton previews the layout while data arrives. Use a spinner for an unknown wait or a progress bar for measurable work.',
  },
  {
    name: 'Progress indicators',
    meaning:
      'A determinate bar shows how much is done. Use an indeterminate indicator when the total is unknown, like processing after an upload.',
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
      'Show the expected result immediately, then reconcile it with the server. On failure, roll back or mark the change unsaved and offer retry.',
  },
  {
    id: 'motion-undo-over-confirm',
    name: 'Undo and confirmation',
    meaning:
      'Offer undo for recoverable actions like archiving. Explain the consequences and ask before an irreversible deletion.',
  },
  {
    aliases: ['ux-principles-zeigarnik-effect'],
    name: 'Saved progress / resume',
    meaning:
      'Keep an unfinished draft and reopen it at the last incomplete step so people can continue later.',
  },
  {
    name: 'Toasts / snackbars',
    meaning:
      'Brief feedback that may include an action like Undo. Give unresolved errors a persistent place on the page.',
  },
  {
    name: 'Persistent alert / banner',
    meaning:
      'Keep an important message in view while it applies, such as an offline notice until sync resumes.',
  },
  {
    id: 'components-modals-sheets-drawers-popovers',
    name: 'Modal vs non-modal dialogs',
    meaning:
      'A modal drawer blocks the page behind it. A non-modal drawer lets you keep working while it stays open.',
  },
  {
    name: 'Alert dialog',
    meaning:
      'A modal that interrupts work for an important decision, such as whether to discard unsaved changes.',
  },
  {
    name: 'Sheets and drawers',
    meaning:
      'A sheet slides over part of a view, often from below. A side drawer can stay open beside content or block it as a modal.',
  },
  {
    name: 'Popover vs hover card',
    meaning:
      'A popover opens near its trigger. A hover card previews related content on hover or focus, with a way to open it by touch.',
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
      'Tabs switch between panels such as Profile and Billing. Segments can change one chart between weekly and monthly views.',
  },
  {
    name: 'Chips / badges / tags',
    meaning:
      'Remove a filter chip, read a count badge or scan a category tag. Similar shapes can have different jobs.',
  },
  {
    name: 'Data tables',
    meaning:
      'Rows and columns with clear headers. Align comparable numbers, then add sorting or row selection where useful.',
  },
  {
    name: 'Sorting, row selection and bulk actions',
    meaning:
      'Sort by a column, select rows with checkboxes and apply an action such as Archive to the selection.',
  },
  {
    id: 'components-pagination-infinite-scroll',
    name: 'Pagination vs load more vs infinite scroll',
    meaning:
      'Choose numbered pages for direct jumps, Load more for manual batches or infinite scroll for automatic loading. Restore the position on return.',
  },
  {
    name: 'Avatars / fallbacks',
    meaning: 'Profile images, with initials when there is none.',
  },
  {
    aliases: ['polish-pixel-snapping'],
    name: 'Icon stroke weight / icon grid',
    meaning:
      'Use a shared grid to size filled and outlined icons. Match stroke widths across outlined icons. Pixel snapping aligns fine edges to device pixels.',
  },
  {
    name: 'Carousel',
    meaning:
      'Browse a sequence of slides with previous and next controls. Let people pause any automatic movement.',
  },
];

import type { Term } from '../../types/vocabulary.types';

export const componentTerms: Term[] = [
  {
    name: 'Design tokens',
    meaning: 'Named values for colour, space, type and radius.',
    prompt: 'Expose everything as tokens: --space-4, --radius-md.',
  },
  {
    name: 'Component variants',
    meaning: 'Same component in a few styles: primary, secondary, ghost.',
    prompt: 'Give Button variants: primary, secondary, ghost, danger.',
  },
  {
    name: 'Interaction states',
    meaning: 'Default, hover, focus, active and disabled.',
    prompt: 'Design hover, focus, active and disabled for every control.',
  },
  {
    name: 'Empty states',
    meaning: 'What a screen shows before there is any data.',
    prompt: 'Design the empty state: illustration, one line, a create button.',
  },
  {
    name: 'Loading states / skeleton screens',
    meaning: 'Grey placeholders shaped like the coming content.',
    prompt: 'Show skeleton screens that match the final layout.',
  },
  {
    name: 'Error states',
    meaning: 'Showing what went wrong, where, and how to fix it.',
    prompt: 'Show the error inline, under the field, in plain words.',
  },
  {
    name: 'Success states',
    meaning: 'Confirming an action worked.',
    prompt: 'After saving, show a brief success state with a check.',
  },
  {
    name: 'Overflow / long-content states',
    meaning: 'What happens with very long names, lists or numbers.',
    prompt: 'Test with a 60-character name and 1,000 items.',
  },
  {
    name: 'Button hierarchy',
    meaning: 'One primary action, quieter secondary ones.',
    prompt: 'One primary button per view; others secondary or text.',
  },
  {
    name: 'Touch targets (44pt)',
    meaning: 'Tap areas at least 44×44pt, even if the icon is small.',
    prompt: 'Make every tap target at least 44×44.',
  },
  {
    name: 'Focus rings',
    meaning: 'A clear outline on whatever the keyboard is on.',
    prompt: 'Show a 2px focus ring with 2px offset on :focus-visible.',
  },
  {
    name: 'Inline validation',
    meaning: 'Checking input as the person types or leaves the field.',
    prompt: 'Validate on blur, show a check when the field is valid.',
  },
  {
    name: 'Input masks',
    meaning: 'A field that formats as you type.',
    prompt: 'Mask the phone input as (555) 123-4567.',
  },
  {
    name: 'Toasts / snackbars',
    meaning: 'Brief messages that appear and leave on their own.',
    prompt: 'Confirm saves with a toast, bottom centre, 4 seconds.',
  },
  {
    name: 'Modals / sheets / drawers / popovers',
    meaning: 'Overlays: centred, from the bottom, from the side, or attached.',
    prompt: 'Use a bottom sheet on mobile, a dialog on desktop.',
  },
  {
    name: 'Tooltips',
    meaning: 'A short label shown on hover or focus.',
    prompt: 'Give every icon-only button a tooltip.',
  },
  {
    name: 'Command palette',
    meaning: 'A ⌘K search box that runs any action.',
    prompt: 'Add a ⌘K command palette for navigation and actions.',
  },
  {
    name: 'Segmented controls / tabs',
    meaning: 'Mutually exclusive options in one row.',
    prompt: 'Use a segmented control for Day / Week / Month.',
  },
  {
    name: 'Combobox / typeahead',
    meaning: 'An input that suggests matches as you type.',
    prompt: 'Make the country field a typeahead combobox.',
  },
  {
    name: 'Stepper / wizard',
    meaning: 'A task broken into numbered steps.',
    prompt: 'Split checkout into a 3-step wizard with progress.',
  },
  {
    name: 'Chips / badges / tags',
    meaning: 'Small labels for status, filters or categories.',
    prompt: 'Show status as a small badge; filters as removable chips.',
  },
  {
    name: 'Data tables',
    meaning: 'Rows and columns, sortable, aligned by type.',
    prompt: 'Right-align numbers, left-align text, sortable headers.',
  },
  {
    name: 'Pagination / infinite scroll',
    meaning: 'Splitting long lists into pages, or loading as you scroll.',
    prompt: 'Paginate search results, 20 per page.',
  },
  {
    name: 'Avatars / fallbacks',
    meaning: 'Profile images, with initials when there is none.',
    prompt: 'Fall back to coloured initials when an avatar is missing.',
  },
  {
    name: 'Icon stroke weight / icon grid',
    meaning: 'Icons drawn on one grid with one stroke width.',
    prompt: 'Use one icon set: 24px grid, 1.5px stroke.',
  },
];

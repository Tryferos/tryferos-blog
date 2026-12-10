import type { Term } from '../../types/vocabulary.types';

export const accessibilityTerms: Term[] = [
  {
    name: 'Semantic HTML',
    meaning: 'The right element for the job: nav, main, button.',
    prompt: 'Use semantic HTML: header, nav, main, button, not divs.',
  },
  {
    name: 'ARIA roles / labels',
    meaning: 'Extra names and roles for screen readers.',
    prompt: 'Give the icon close button aria-label="Close".',
  },
  {
    name: 'Keyboard navigation / tab order',
    meaning: 'Everything works by keyboard, in a sensible order.',
    prompt: 'Make the tab order follow the visual order.',
  },
  {
    name: 'Focus management / focus trap',
    meaning: 'Moving focus where it should go, keeping it in dialogs.',
    prompt: 'Trap focus in the dialog; return it to the trigger on close.',
  },
  {
    name: 'Screen reader announcements',
    meaning: 'Telling assistive tech that something changed.',
    prompt: 'Announce result counts with an aria-live region.',
  },
  {
    name: 'Skip links',
    meaning: 'A hidden-until-focused link to jump to content.',
    prompt: 'Add a “Skip to content” link as the first tab stop.',
  },
  {
    name: 'Alt text',
    meaning: 'A text description of an image.',
    prompt: 'Write alt text that says what the image shows and why.',
  },
  {
    name: 'Dynamic type / text scaling',
    meaning: 'Layouts that survive 200% text size.',
    prompt: 'Make sure layouts survive 200% text size.',
  },
  {
    name: 'High contrast mode',
    meaning: 'A forced-colours mode with only a few colours.',
    prompt: 'Test in forced-colours mode; keep borders on controls.',
  },
  {
    name: 'Colour never the only signal',
    meaning: 'Pair colour with an icon, text or pattern.',
    prompt: 'Pair status colours with icons and text.',
  },
  {
    name: 'RTL / localization',
    meaning: 'Mirroring layouts for right-to-left languages.',
    prompt: 'Use logical properties (margin-inline) so RTL mirrors.',
  },
  {
    name: 'Text expansion',
    meaning: 'Translations can be 30–40% longer.',
    prompt: 'Leave room for 40% text expansion in buttons.',
  },
];

import type { Term } from '@/types/vocabulary.types';

export const accessibilityTerms: Term[] = [
  {
    name: 'Semantic HTML',
    meaning: 'The right element for the job: nav, main, button.',
  },
  {
    name: 'ARIA roles / labels',
    meaning: 'Extra names and roles for screen readers.',
  },
  {
    name: 'Keyboard navigation / tab order',
    meaning: 'Everything works by keyboard, in a sensible order.',
  },
  {
    name: 'Focus management / focus trap',
    meaning: 'Moving focus where it should go, keeping it in dialogs.',
  },
  {
    name: 'Screen reader announcements',
    meaning: 'Telling assistive tech that something changed.',
  },
  {
    name: 'Skip links',
    meaning: 'A hidden-until-focused link to jump to content.',
  },
  {
    name: 'Alt text',
    meaning: 'A text description of an image.',
  },
  {
    name: 'Dynamic type / text scaling',
    meaning: 'Layouts that survive 200% text size.',
  },
  {
    name: 'High contrast mode',
    meaning: 'A forced-colours mode with only a few colours.',
  },
  {
    name: 'Colour never the only signal',
    meaning: 'Pair colour with an icon, text or pattern.',
  },
  {
    name: 'RTL / localization',
    meaning: 'Mirroring layouts for right-to-left languages.',
  },
  {
    name: 'Text expansion',
    meaning: 'Translations can be 30–40% longer.',
  },
];

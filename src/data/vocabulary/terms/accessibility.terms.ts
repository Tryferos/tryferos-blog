import type { Term } from '@/types/vocabulary.types';

export const accessibilityTerms: Term[] = [
  {
    name: 'Semantic HTML',
    meaning:
      'Use HTML elements that describe their purpose, like a button for an action.',
  },
  {
    id: 'accessibility-aria-roles-labels',
    name: 'ARIA roles vs accessible names',
    meaning:
      'A role tells you what a control is. Its name tells you what it does.',
  },
  {
    name: 'Accessible name and description',
    meaning:
      'The name identifies a control. The description adds context or instructions.',
  },
  {
    name: 'Keyboard navigation / tab order',
    meaning: 'Tab moves between controls in a logical order.',
  },
  {
    id: 'accessibility-focus-management-focus-trap',
    name: 'Focus management vs focus trap',
    meaning:
      'Move focus into a modal, keep it there until it closes, then return it.',
  },
  {
    name: 'Focus not obscured',
    meaning: 'Keep the focused control in view above sticky bars.',
  },
  {
    name: 'Non-drag alternatives',
    meaning: 'Let people perform a drag action with taps or clicks too.',
  },
  {
    name: 'Screen reader announcements',
    meaning: 'Announce a status like “Saved” without moving focus.',
  },
  {
    name: 'Skip links',
    meaning:
      'A shortcut past repeated content. Keep it visible or reveal it when the link receives focus.',
  },
  {
    name: 'Alt text',
    meaning: 'Describe the image’s purpose in context.',
  },
  {
    id: 'accessibility-dynamic-type-text-scaling',
    name: 'Dynamic Type vs text scaling',
    meaning:
      'Dynamic Type follows Apple’s text size setting. Text scaling also covers custom sizes.',
  },
  {
    name: 'Reflow',
    meaning: 'Rearrange content as space shrinks.',
  },
  {
    id: 'accessibility-high-contrast-mode',
    name: 'Forced colours vs contrast preference',
    meaning:
      'Forced colours replace the palette. Contrast preferences request a change.',
  },
  {
    name: 'Colour never the only signal',
    meaning: 'Pair colour with an icon, text or pattern.',
  },
  {
    name: 'Non-text contrast',
    meaning:
      'Key graphics and control outlines generally need 3:1 contrast with adjacent colours.',
  },
  {
    id: 'accessibility-rtl-localization',
    name: 'RTL vs localisation',
    meaning:
      'RTL adapts reading direction. Localisation also adapts language and formats.',
  },
  {
    name: 'Text expansion',
    meaning: 'Short labels can grow several times longer in translation.',
  },
];

import type { Term } from '@/types/vocabulary.types';

export const accessibilityTerms: Term[] = [
  {
    name: 'Semantic HTML',
    meaning:
      'Use elements that describe their purpose, like nav for navigation and button for an action.',
  },
  {
    id: 'accessibility-aria-roles-labels',
    name: 'ARIA roles vs accessible names',
    meaning:
      'A role says what a control is, such as a button. Its name says which one, like “Send”. Native elements and visible labels often provide both.',
  },
  {
    name: 'Accessible name and description',
    meaning:
      'The name identifies a control, like “Remove attachment”. A description adds context, like “The original file stays on your device”.',
  },
  {
    name: 'Keyboard navigation / tab order',
    meaning:
      'Tab moves between controls in a logical order. Arrow keys often move inside a group such as a tab list.',
  },
  {
    id: 'accessibility-focus-management-focus-trap',
    name: 'Focus management vs focus trap',
    meaning:
      'Move focus into a modal, keep it inside while open, provide a way to close it and return focus to the trigger when appropriate.',
  },
  {
    name: 'Focus not obscured',
    meaning:
      'Keep the focused control in view above sticky bars. WCAG AA requires that author-created content never hides it completely.',
  },
  {
    name: 'Non-drag alternatives',
    meaning:
      'Let people perform a drag action with taps or clicks too. Offer Move up and Move down beside a sortable row.',
  },
  {
    name: 'Screen reader announcements',
    meaning:
      'Announce a status like “Saved” without moving focus. Reserve interrupting alerts for urgent information.',
  },
  {
    name: 'Skip links',
    meaning:
      'A shortcut past repeated content. Keep it visible or reveal it when the link receives focus.',
  },
  {
    name: 'Alt text',
    meaning:
      'Describe the image’s purpose in context. Name the action for an image button and use empty alt text for decorative images.',
  },
  {
    id: 'accessibility-dynamic-type-text-scaling',
    name: 'Dynamic Type vs text scaling',
    meaning:
      'Apple Dynamic Type adapts text to the preferred size. On the web, check text resized to 200% without losing content or controls.',
  },
  {
    name: 'Reflow',
    meaning:
      'Rearrange content as space shrinks. At 320 CSS pixels wide, an article should read without horizontal scrolling.',
  },
  {
    id: 'accessibility-high-contrast-mode',
    name: 'Forced colours vs contrast preference',
    meaning:
      'Forced colours replaces the palette with system colours. A preference for more contrast can leave the palette under your control.',
  },
  {
    name: 'Colour never the only signal',
    meaning: 'Pair colour with an icon, text or pattern.',
  },
  {
    name: 'Non-text contrast',
    meaning:
      'Essential visual cues for controls, states and graphics generally need at least 3:1 contrast against adjacent colours.',
  },
  {
    id: 'accessibility-rtl-localization',
    name: 'RTL vs localisation',
    meaning:
      'Right-to-left layouts adapt reading order and directional cues while preserving mixed text like phone numbers. Localisation also covers dates, numbers and language.',
  },
  {
    name: 'Text expansion',
    meaning:
      'Short labels can grow several times longer in translation. Try real translations and artificially lengthened text during testing.',
  },
];

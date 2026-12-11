import type { Term } from '@/types/vocabulary.types';

export const responsiveTerms: Term[] = [
  {
    name: 'Mobile-first',
    meaning: 'Design the small screen first, then add.',
  },
  {
    name: 'Breakpoints',
    meaning: 'Widths where the layout changes.',
  },
  {
    name: 'Container queries',
    meaning: 'Components adapt to their container, not the screen.',
  },
  {
    name: 'Fluid type and spacing',
    meaning: 'Sizes that scale smoothly with the viewport.',
  },
  {
    name: 'Touch vs pointer input',
    meaning: 'Fingers are big and can’t hover; mice are precise.',
  },
  {
    name: 'Thumb zone',
    meaning: 'The screen area a thumb reaches easily.',
  },
  {
    name: 'Safe areas / notch',
    meaning: 'Insets that keep content clear of notches and home bars.',
  },
  {
    name: 'Adaptive navigation',
    meaning: 'Navigation that changes shape per screen size.',
  },
  {
    name: 'Responsive tables',
    meaning: 'Tables that scroll, stack or reflow on small screens.',
  },
];

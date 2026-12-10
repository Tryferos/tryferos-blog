import type { Term } from '../../types/vocabulary.types';

export const responsiveTerms: Term[] = [
  {
    name: 'Mobile-first',
    meaning: 'Design the small screen first, then add.',
    prompt: 'Design mobile-first, then enhance for wider screens.',
  },
  {
    name: 'Breakpoints',
    meaning: 'Widths where the layout changes.',
    prompt: 'Breakpoints at 640, 768, 1024 and 1280.',
  },
  {
    name: 'Container queries',
    meaning: 'Components adapt to their container, not the screen.',
    prompt: 'Use container queries so the card adapts to its slot.',
  },
  {
    name: 'Fluid type and spacing',
    meaning: 'Sizes that scale smoothly with the viewport.',
    prompt: 'Use clamp() for fluid headings: 32px to 52px.',
  },
  {
    name: 'Touch vs pointer input',
    meaning: 'Fingers are big and can’t hover; mice are precise.',
    prompt: 'On touch, don’t rely on hover; enlarge targets.',
  },
  {
    name: 'Thumb zone',
    meaning: 'The screen area a thumb reaches easily.',
    prompt: 'Put primary actions in the bottom thumb zone.',
  },
  {
    name: 'Safe areas / notch',
    meaning: 'Insets that keep content clear of notches and home bars.',
    prompt: 'Pad with env(safe-area-inset-*) for notch and home bar.',
  },
  {
    name: 'Adaptive navigation',
    meaning: 'Navigation that changes shape per screen size.',
    prompt: 'Bottom tabs on phones, a rail on tablets, a sidebar on desktop.',
  },
  {
    name: 'Responsive tables',
    meaning: 'Tables that scroll, stack or reflow on small screens.',
    prompt: 'On mobile, turn table rows into stacked cards.',
  },
];

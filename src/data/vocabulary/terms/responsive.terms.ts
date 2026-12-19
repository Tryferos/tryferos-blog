import type { Term } from '@/types/vocabulary.types';

export const responsiveTerms: Term[] = [
  { name: 'Mobile-first', meaning: 'Design the small screen first, then add.' },
  {
    name: 'Breakpoints',
    meaning: 'Widths or heights where the layout changes.',
  },
  {
    name: 'Container queries',
    meaning: 'Components adapt to their container, not the screen.',
  },
  {
    name: 'Fluid type and spacing',
    meaning:
      'Scale text and spacing smoothly between limits as the available width changes.',
  },
  {
    id: 'responsive-touch-vs-pointer-input',
    name: 'Pointer precision and hover',
    meaning:
      'Adapt controls to how precisely a pointer can aim and whether it can hover.',
  },
  {
    name: 'Thumb zone',
    meaning:
      'The area a thumb can reach comfortably changes with grip, hand and device size.',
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

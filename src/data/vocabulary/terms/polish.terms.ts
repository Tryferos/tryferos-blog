import type { Term } from '@/types/vocabulary.types';

export const polishTerms: Term[] = [
  {
    name: 'Pixel snapping',
    meaning: 'Lines and edges land on whole pixels so they stay crisp.',
  },
  {
    name: 'Layout shift (CLS)',
    meaning: 'Content jumping as late things load.',
  },
  {
    name: 'Image aspect ratios / placeholders',
    meaning: 'Fixed shapes and soft placeholders while images load.',
  },
  {
    name: 'Perceived performance',
    meaning: 'Making waits feel shorter than they are.',
  },
  {
    name: 'Dark mode parity',
    meaning: 'Dark mode gets the same care as light.',
  },
  {
    name: 'Favicon / OG image',
    meaning: 'The tab icon and the preview card when shared.',
  },
  {
    name: 'Squint test',
    meaning: 'Blur your eyes: the important thing should still win.',
  },
  {
    name: 'Reference matching',
    meaning: 'Comparing the build with the design side by side.',
  },
  {
    name: 'Heuristic evaluation',
    meaning: 'Checking a design against usability rules.',
  },
  {
    name: 'Design QA',
    meaning: 'Checking spacing, states and details before shipping.',
  },
  {
    name: 'Visual regression testing',
    meaning: 'Automated screenshots compared to catch visual changes.',
  },
  {
    name: 'Usability testing',
    meaning: 'Watching real people try real tasks.',
  },
];

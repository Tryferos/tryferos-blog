import type { Term } from '../../types/vocabulary.types';

export const polishTerms: Term[] = [
  {
    name: 'Pixel snapping',
    meaning: 'Lines and edges land on whole pixels so they stay crisp.',
    prompt: 'Snap borders to whole pixels; no blurry half-pixel lines.',
  },
  {
    name: 'Layout shift (CLS)',
    meaning: 'Content jumping as late things load.',
    prompt: 'Reserve space for images so nothing shifts on load.',
  },
  {
    name: 'Image aspect ratios / placeholders',
    meaning: 'Fixed shapes and soft placeholders while images load.',
    prompt: 'Give images a fixed aspect ratio and a blurred placeholder.',
  },
  {
    name: 'Perceived performance',
    meaning: 'Making waits feel shorter than they are.',
    prompt: 'Show progress instantly; load above-the-fold first.',
  },
  {
    name: 'Dark mode parity',
    meaning: 'Dark mode gets the same care as light.',
    prompt: 'Design dark mode with equal care: test every screen.',
  },
  {
    name: 'Favicon / OG image',
    meaning: 'The tab icon and the preview card when shared.',
    prompt: 'Make a favicon and a 1200×630 OG image.',
  },
  {
    name: 'Squint test',
    meaning: 'Blur your eyes: the important thing should still win.',
    prompt: 'Squint at the screen: the CTA should still stand out.',
  },
  {
    name: 'Reference matching',
    meaning: 'Comparing the build with the design side by side.',
    prompt: 'Match the Figma frame within 2px; overlay to check.',
  },
  {
    name: 'Heuristic evaluation',
    meaning: 'Checking a design against usability rules.',
    prompt: 'Run a Nielsen heuristic review and list issues by severity.',
  },
  {
    name: 'Design QA',
    meaning: 'Checking spacing, states and details before shipping.',
    prompt: 'Do a design QA pass: spacing, states, copy, dark mode.',
  },
  {
    name: 'Visual regression testing',
    meaning: 'Automated screenshots compared to catch visual changes.',
    prompt: 'Add visual regression tests on key screens.',
  },
  {
    name: 'Usability testing',
    meaning: 'Watching real people try real tasks.',
    prompt: 'Test with 5 users; note where they hesitate.',
  },
];

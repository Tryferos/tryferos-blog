import type { Term } from '@/types/vocabulary.types';

export const reviewTerms: Term[] = [
  {
    id: 'polish-design-qa',
    name: 'Design QA',
    meaning:
      'Check spacing, labels, focus and loading or error states across screens and themes.',
  },
  {
    id: 'polish-heuristic-evaluation',
    name: 'Heuristic evaluation',
    meaning: 'Inspect a flow against usability principles.',
  },
  {
    id: 'polish-visual-regression-testing',
    name: 'Visual regression testing',
    meaning:
      'Compare screenshots at fixed sizes to catch unexpected visual changes.',
  },
  {
    id: 'polish-usability-testing',
    name: 'Usability testing',
    meaning:
      'Watch people attempt realistic tasks. Record where they hesitate, get stuck or need help.',
  },
  {
    name: 'Core Web Vitals',
    meaning:
      'LCP measures loading, INP measures responsiveness and CLS measures layout shifts.',
  },
  {
    id: 'polish-favicon-og-image',
    name: 'Favicon / OG image',
    meaning:
      'A favicon marks a browser tab. An OG image previews a shared link.',
  },
];

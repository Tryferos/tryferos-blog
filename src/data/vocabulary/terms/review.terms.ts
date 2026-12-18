import type { Term } from '@/types/vocabulary.types';

export const reviewTerms: Term[] = [
  {
    id: 'polish-design-qa',
    name: 'Design QA',
    meaning:
      'Before release, check spacing, long labels, keyboard focus, loading and error states across screen sizes and themes.',
  },
  {
    id: 'polish-heuristic-evaluation',
    name: 'Heuristic evaluation',
    meaning:
      'Inspect a flow against usability principles. Check visible status, clear exits and recovery from mistakes.',
  },
  {
    id: 'polish-visual-regression-testing',
    name: 'Visual regression testing',
    meaning:
      'Compare screenshots against approved baselines at fixed viewport sizes to catch unintended visual changes.',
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
      'LCP measures when the largest visible content element appears, INP measures interaction responsiveness and CLS measures visual stability.',
  },
  {
    id: 'polish-favicon-og-image',
    name: 'Favicon / OG image',
    meaning:
      'A favicon identifies a browser tab. An Open Graph image previews the page when someone shares its link.',
  },
];

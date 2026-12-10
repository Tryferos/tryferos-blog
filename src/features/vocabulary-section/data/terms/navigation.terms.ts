import type { Term } from '../../types/vocabulary.types';

export const navigationTerms: Term[] = [
  {
    name: 'Information architecture',
    meaning: 'How content is organised and labelled.',
    prompt: 'Sketch the IA first: a 3-level sitemap.',
  },
  {
    name: 'Wayfinding',
    meaning: 'Telling people where they are and where they can go.',
    prompt: 'Highlight the current page in the nav.',
  },
  {
    name: 'Tab bar / sidebar / top nav',
    meaning: 'The main navigation pattern and where it lives.',
    prompt: 'Use a sidebar on desktop and a tab bar on mobile.',
  },
  {
    name: 'Breadcrumbs',
    meaning: 'A trail back up the hierarchy.',
    prompt: 'Add breadcrumbs above the article title.',
  },
  {
    name: 'Master–detail',
    meaning: 'A list on one side, the selected item on the other.',
    prompt: 'Use master–detail: list left, selected item right.',
  },
  {
    name: 'Deep linking',
    meaning: 'A URL that opens one exact view or state.',
    prompt: 'Make every tab and filter deep-linkable in the URL.',
  },
  {
    name: 'Back behaviour',
    meaning: 'Where Back goes, and what state it restores.',
    prompt: 'Back should restore the scroll position and filters.',
  },
  {
    name: 'Search / filters / facets',
    meaning: 'Finding by query, narrowing by attributes.',
    prompt: 'Add faceted filters with counts beside each option.',
  },
  {
    name: 'Onboarding (FTUE)',
    meaning: 'The first-time experience that gets people going.',
    prompt: 'Onboard in 3 cards, skippable, ending in a real action.',
  },
  {
    name: 'Contextual help',
    meaning: 'Help placed right where the question comes up.',
    prompt: 'Add a “?” hint next to confusing fields.',
  },
  {
    name: 'Keyboard shortcuts',
    meaning: 'Keys that do common actions fast.',
    prompt: 'Add shortcuts: ⌘K search, J/K to move, ? for help.',
  },
];

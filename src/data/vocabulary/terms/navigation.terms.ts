import type { Term } from '@/types/vocabulary.types';

export const navigationTerms: Term[] = [
  {
    name: 'Information architecture',
    meaning: 'How content is organised and labelled.',
  },
  {
    name: 'Wayfinding',
    meaning:
      'Show a current-page marker and a local heading so people can tell where they are and where to go next.',
  },
  {
    id: 'navigation-tab-bar-sidebar-top-nav',
    name: 'Tab bar / sidebar / navbar',
    meaning:
      'A tab bar switches destinations. A sidebar can hold tools or links. A top navigation bar keeps primary destinations above the content.',
  },
  { name: 'Breadcrumbs', meaning: 'A trail back up the hierarchy.' },
  {
    name: 'In-page navigation',
    meaning:
      'Link to headings within a long page and highlight the section currently in view.',
  },
  {
    id: 'navigation-master-detail',
    name: 'List–detail',
    meaning:
      'Show a list beside the selected item on wide screens. On small screens, open the detail with a way back to the same list position.',
  },
  {
    name: 'Deep linking',
    meaning: 'A URL that opens one exact view or state.',
  },
  {
    name: 'Back behaviour',
    meaning: 'Where Back goes, and what state it restores.',
  },
  {
    id: 'navigation-search-filters-facets',
    name: 'Search vs filters vs facets',
    meaning:
      'Search matches a query. Filters narrow results. Facets group available filter values by attribute, often with counts.',
  },
  {
    id: 'navigation-onboarding-ftue',
    name: 'Onboarding / first-time experience',
    meaning:
      'Guide new users to a first useful action. Let returning users resume their work.',
  },
  {
    name: 'Contextual help',
    meaning: 'Help placed right where the question comes up.',
  },
  { name: 'Keyboard shortcuts', meaning: 'Keys that do common actions fast.' },
];

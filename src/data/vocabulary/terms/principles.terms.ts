import type { Term } from '@/types/vocabulary.types';

export const principlesTerms: Term[] = [
  {
    id: 'ux-principles-tesler-s-law',
    name: "Tesler's law",
    meaning: 'Some complexity is inherent in a task.',
  },
  {
    id: 'ux-principles-peak-end-rule',
    name: 'Peak-end rule',
    meaning:
      'A memorable high or low point and the ending can influence how people remember a flow.',
  },
  {
    id: 'ux-principles-aesthetic-usability-effect',
    name: 'Aesthetic-usability effect',
    meaning: 'People may rate an attractive screen easier to use.',
  },
  {
    id: 'ux-principles-goal-gradient-effect',
    name: 'Goal gradient effect',
    related: { section: 'design', id: 'components-progress-indicators' },
    meaning: 'People may put in more effort near a goal.',
  },
];

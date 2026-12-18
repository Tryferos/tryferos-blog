import type { Term } from '@/types/vocabulary.types';

export const principlesTerms: Term[] = [
  {
    id: 'ux-principles-tesler-s-law',
    name: "Tesler's law",
    meaning:
      'Some complexity is inherent in a task. Prefilling a known address shifts work from the person to the system.',
  },
  {
    id: 'ux-principles-peak-end-rule',
    name: 'Peak-end rule',
    meaning:
      'A memorable high or low point and the ending can influence how people remember a flow. Give the final receipt as much care as checkout.',
  },
  {
    id: 'ux-principles-aesthetic-usability-effect',
    name: 'Aesthetic-usability effect',
    meaning:
      'People may rate an attractive screen easier to use. Check whether they can actually finish the task.',
  },
  {
    id: 'ux-principles-goal-gradient-effect',
    name: 'Goal gradient effect',
    related: { section: 'design', id: 'components-progress-indicators' },
    meaning:
      'People may put in more effort near a goal. In gamification, show the remaining steps and count only real progress.',
  },
];

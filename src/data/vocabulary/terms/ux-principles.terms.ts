import type { Term } from '@/types/vocabulary.types';

export const uxPrincipleTerms: Term[] = [
  {
    aliases: ['ux-principles-von-restorff-effect'],
    name: 'Visual hierarchy',
    meaning: 'Size, weight and colour guide attention.',
  },
  {
    name: 'Progressive disclosure',
    meaning: 'Show the basics first and reveal advanced options on request.',
  },
  {
    id: 'ux-principles-affordances-signifiers',
    name: 'Affordances vs signifiers',
    meaning:
      'An affordance is what you can do. A signifier shows how to do it.',
  },
  { name: "Fitts's law", meaning: 'Bigger, closer targets are faster to hit.' },
  {
    name: "Hick's law",
    meaning:
      'Choosing among similar options tends to take longer as choices grow.',
  },
  {
    name: "Jakob's law",
    meaning: 'People expect your site to work like the ones they know.',
  },
  {
    id: 'ux-principles-miller-s-law',
    name: 'Chunking / Miller’s law',
    meaning:
      'Group related information into memorable units, like the digits of a phone number.',
  },
  {
    name: 'Recognition over recall',
    meaning: 'Show options instead of making people remember them.',
  },
  {
    name: 'Mental models',
    meaning: 'What people believe about how the thing works.',
  },
  {
    name: 'Information scent',
    meaning: 'Labels that tell people they are on the right path.',
  },
  { name: 'Cognitive load', meaning: 'The mental effort a screen demands.' },
  {
    name: 'Sensible defaults',
    meaning:
      'Start with a safe, useful choice. Leave optional consent unchecked.',
  },
  {
    name: 'Error prevention',
    meaning: 'Design so mistakes can’t easily happen.',
  },
  {
    name: 'Forgiving formats',
    meaning: 'Accept input in any reasonable form.',
  },
];

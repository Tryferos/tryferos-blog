import type { Term } from '@/types/vocabulary.types';

export const copyTerms: Term[] = [
  {
    name: 'Microcopy',
    meaning: 'Short interface text such as labels, hints and confirmations.',
  },
  {
    name: 'Voice and tone',
    meaning: 'Consistent personality, adjusted to the moment.',
  },
  {
    name: 'Action-led button labels',
    meaning:
      'Name the consequence with a verb and object, like “Send invoice”. Keep familiar short labels such as “Save” when the object is clear.',
  },
  {
    name: 'Error messages',
    meaning: 'What happened and how to fix it, without blame.',
  },
  {
    name: 'Label vs placeholder',
    meaning: 'Labels stay visible as you type. Placeholders disappear.',
  },
  {
    name: 'Helper text',
    meaning: 'A short hint under a field, before any error.',
  },
  {
    name: 'Sentence case',
    meaning:
      'Capitalise the first word and preserve proper names, acronyms and other capitals the language requires.',
  },
  { name: 'Front-loading', meaning: 'Key words first so a skim catches them.' },
];

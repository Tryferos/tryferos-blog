import type { Term } from '../../types/vocabulary.types';

export const copyTerms: Term[] = [
  {
    name: 'Microcopy',
    meaning: 'The small words: labels, hints, confirmations.',
    prompt: 'Write microcopy that is short, specific and human.',
  },
  {
    name: 'Voice and tone',
    meaning: 'Consistent personality, adjusted to the moment.',
    prompt: 'Friendly and plain; calmer in error states.',
  },
  {
    name: 'Action-led button labels',
    meaning: 'Buttons say what they do: verb + object.',
    prompt: 'Label buttons with verb + noun: “Delete file”, not “OK”.',
  },
  {
    name: 'Error messages',
    meaning: 'What happened and how to fix it, without blame.',
    prompt: 'Errors say what happened and what to do next.',
  },
  {
    name: 'Label vs placeholder',
    meaning: 'Labels stay visible; placeholders vanish when typing.',
    prompt: 'Always use visible labels; placeholders only as examples.',
  },
  {
    name: 'Helper text',
    meaning: 'A short hint under a field, before any error.',
    prompt: 'Add helper text: “At least 8 characters”.',
  },
  {
    name: 'Sentence case',
    meaning: 'Only the first word capitalised.',
    prompt: 'Use sentence case for all labels and headings.',
  },
  {
    name: 'Front-loading',
    meaning: 'Key words first so a skim catches them.',
    prompt: 'Front-load headings: put the key word first.',
  },
];

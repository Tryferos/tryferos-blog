import type { Term } from '@/types/vocabulary.types';

export const genresTerms: Term[] = [
  {
    name: 'Platformer',
    meaning: 'Time jumps between platforms, avoid hazards and reach the exit.',
  },
  {
    name: 'Puzzle game',
    meaning:
      'Solve a problem under a set of rules, like lighting every tile with a limited number of moves.',
  },
  {
    name: 'Deckbuilder',
    meaning:
      'Choose cards to add or remove during play so later draws support a particular strategy.',
  },
  {
    name: 'Tower defence',
    meaning:
      'Place defences along enemy routes and survive waves before too many enemies reach the base.',
  },
  {
    name: 'Strategy / tactics',
    meaning: 'Strategy sets long-term goals. Tactics decide the next move.',
  },
  {
    name: 'Survival',
    meaning: 'Manage scarce resources and threats to stay alive.',
  },
  {
    name: 'Roguelike / roguelite',
    meaning:
      'Death resets a run. Roguelites often keep some upgrades between runs.',
  },
  {
    id: 'fun-sandbox-toybox',
    name: 'Sandbox / toybox',
    meaning: 'Give players tools to experiment and set their own goals.',
  },
  {
    name: 'Action RPG',
    meaning:
      'Fight in real time and develop a character’s skills and equipment.',
  },
  {
    name: 'Co-op vs competitive play',
    meaning: 'Work towards a shared goal or compete against other players.',
  },
];

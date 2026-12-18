import type { Term } from '@/types/vocabulary.types';

export const genresTerms: Term[] = [
  {
    name: 'Platformer',
    meaning:
      'Time jumps between platforms, avoid hazards and reach the exit. Decide whether the screen scrolls or each room fits in one view.',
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
    meaning:
      'Strategy sets longer-term goals like controlling territory. Tactics cover immediate decisions like flanking a unit.',
  },
  {
    name: 'Survival',
    meaning:
      'Manage scarce resources and threats to stay alive. Decide whether food, shelter or time is the main pressure.',
  },
  {
    name: 'Roguelike / roguelite',
    meaning:
      'Runs often feature changing layouts and a reset on death. Specify which upgrades persist, a common roguelite feature.',
  },
  {
    id: 'fun-sandbox-toybox',
    name: 'Sandbox / toybox',
    meaning:
      'A sandbox or toybox gives players tools and freedom to set their own goals, sometimes alongside optional objectives.',
  },
  {
    name: 'Action RPG',
    meaning:
      'Control a character in real-time combat and develop their abilities, equipment and role over time.',
  },
  {
    name: 'Co-op vs competitive play',
    meaning:
      'Players can pursue a shared goal, compete for the same prize or cooperate in teams against one another.',
  },
];

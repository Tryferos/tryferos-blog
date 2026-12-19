import type { Term } from '@/types/vocabulary.types';

export const progressionTerms: Term[] = [
  {
    name: 'Experience points (XP) / levels',
    meaning: 'Earn points until you reach the next level.',
  },
  {
    name: 'Skill tree / unlocks',
    meaning: 'Connect upgrades through prerequisites.',
  },
  {
    name: 'Loadout / build',
    meaning:
      'A loadout is your selected gear. A build combines gear and skills into a strategy.',
  },
  {
    name: 'Resource sources and sinks',
    meaning: 'Sources add resources to the game. Sinks remove them.',
  },
  {
    name: 'Costs and upgrades',
    meaning: 'Spend resources to improve an ability or item.',
  },
  {
    name: 'Loot table / drop rate',
    meaning: 'The table lists possible rewards. Drop rates give their chances.',
  },
  {
    id: 'fun-variable-reward',
    name: 'Variable reward',
    meaning:
      'Vary when a reward arrives, what it contains or how much it gives.',
  },
  {
    id: 'fun-collections-completionism',
    name: 'Collections and completionism',
    meaning: 'Track collected items and show what’s left to complete a set.',
  },
];

import type { Term } from '@/types/vocabulary.types';

export const progressionTerms: Term[] = [
  {
    name: 'Experience points (XP) / levels',
    meaning:
      'Award progress towards a threshold. Decide whether levelling up grants a new skill, a stat increase or a choice.',
  },
  {
    name: 'Skill tree / unlocks',
    meaning:
      'Connect upgrades through prerequisites. Highlight the next available branch and explain why other choices are locked.',
  },
  {
    name: 'Loadout / build',
    meaning:
      'A loadout is the equipment and abilities selected for play. A build combines choices around a strategy like blocking and counterattacking.',
  },
  {
    name: 'Resource sources and sinks',
    meaning:
      'Sources introduce resources and sinks remove them. Deliveries earn coins and upgrades take them out of circulation.',
  },
  {
    name: 'Costs and upgrades',
    meaning:
      'Show price, available balance and the effect of an upgrade. Reject a purchase without changing the balance if funds are insufficient.',
  },
  {
    name: 'Loot table / drop rate',
    meaning:
      'A loot table lists possible rewards. A drop rate gives the chance of a result. Specify whether the roll can return nothing.',
  },
  {
    id: 'fun-variable-reward',
    name: 'Variable reward',
    meaning:
      'Vary when a reward arrives, what it contains or how much it gives. Make the odds clear when players spend resources.',
  },
  {
    id: 'fun-collections-completionism',
    name: 'Collections and completionism',
    meaning:
      'A collection is a set of items. Completionism is the goal of finishing every set or challenge. Signal which entries are missing.',
  },
];

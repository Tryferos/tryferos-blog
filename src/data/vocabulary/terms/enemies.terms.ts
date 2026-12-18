import type { Term } from '@/types/vocabulary.types';

export const enemiesTerms: Term[] = [
  {
    name: 'Perception / line of sight',
    meaning:
      'Use sight range, viewing angle, obstacles and sound to decide what an enemy notices.',
  },
  {
    name: 'Patrol, chase and search',
    meaning:
      'Patrol until a guard sees the player. Search the last known position for five seconds before returning.',
  },
  {
    name: 'Aggro and leash distance',
    meaning:
      'Aggro determines who attracts an enemy’s attention. A leash limits how far it will pursue them from home.',
  },
  {
    name: 'Finite state machine (FSM)',
    meaning:
      'One state controls behaviour at a time. Conditions like losing sight of a target trigger transitions between patrol, chase and return.',
  },
  {
    name: 'Behaviour tree / blackboard',
    meaning:
      'A tree selects actions using conditions. A blackboard holds facts such as a target’s last known position.',
  },
  {
    name: 'Utility AI',
    meaning:
      'Score possible actions and choose the most useful one. As health drops, taking cover can outrank attacking.',
  },
  {
    name: 'Pathfinding / A* / navmesh',
    meaning:
      'A navigation mesh describes walkable space. A* can search connected areas for a low-cost path around obstacles.',
  },
  {
    name: 'Local avoidance',
    meaning:
      'Steer around nearby allies while following a route. Replan or choose a fallback if the destination becomes unreachable.',
  },
  {
    name: 'Spawn points and waves',
    meaning:
      'Choose safe entry points and release groups over time. Give players room to react before enemies can attack.',
  },
  {
    name: 'Boss phases',
    meaning:
      'Change the attack pattern at a threshold, like half health. Signal the transition and leave an opening to learn the new pattern.',
  },
];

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
      'Enemies follow a route, pursue a target and search after losing sight of it.',
  },
  {
    name: 'Aggro and leash distance',
    meaning:
      'Aggro starts pursuit. Leash distance limits how far an enemy follows.',
  },
  {
    name: 'Finite state machine (FSM)',
    meaning: 'One state controls behaviour at a time.',
  },
  {
    name: 'Behaviour tree / blackboard',
    meaning: 'A tree picks actions using facts stored on a shared blackboard.',
  },
  {
    name: 'Utility AI',
    meaning: 'Score possible actions and choose the most useful one.',
  },
  {
    name: 'Pathfinding / A* / navmesh',
    meaning: 'A* can find a route across a mesh of walkable areas.',
  },
  {
    name: 'Local avoidance',
    meaning: 'Steer around nearby allies while following a route.',
  },
  {
    name: 'Spawn points and waves',
    meaning: 'Spawn points set where enemies appear. Waves group them by time.',
  },
  {
    name: 'Boss phases',
    meaning: 'Change the attack pattern at a threshold, like half health.',
  },
];

import { gameplayTermGroups } from './game.gameplay.term-groups';
import { worldTermGroups } from './game.world.term-groups';
import { technicalTermGroups } from './game.technical.term-groups';
import { advancedTermGroups } from './game.advanced.term-groups';

export const gameTermGroups = [
  ...gameplayTermGroups,
  ...worldTermGroups,
  ...technicalTermGroups,
  ...advancedTermGroups,
];

import {
  IconBolt,
  IconCoins,
  IconConfetti,
  IconDeviceGamepad,
  IconDeviceGamepad2,
  IconFlag,
  IconRobot,
  IconRun,
  IconSwords,
  IconUsers,
  IconWalk,
} from '@tabler/icons-react';

import { genresTerms } from './terms/genres.terms';
import { rulesTerms } from './terms/rules.terms';
import { controlsGameTerms } from './terms/controls-game.terms';
import { movementTerms } from './terms/movement.terms';
import { combatTerms } from './terms/combat.terms';
import { gameFeelTerms } from './terms/game-feel.terms';
import { animationTerms } from './terms/animation.terms';
import { enemiesTerms } from './terms/enemies.terms';
import { funTerms } from './terms/fun.terms';
import { progressionTerms } from './terms/progression.terms';
import { multiplayerTerms } from './terms/multiplayer.terms';
import type { TermGroup } from '@/types/vocabulary.types';

export const gameplayTermGroups: TermGroup[] = [
  {
    slug: 'genres',
    title: 'Game types',
    description: 'How players spend a turn, a level or a whole run.',
    Icon: IconDeviceGamepad2,
    terms: genresTerms,
  },
  {
    slug: 'rules',
    title: 'Rules and objectives',
    description: 'What players can do, how they win and what happens next.',
    Icon: IconFlag,
    terms: rulesTerms,
  },
  {
    slug: 'controls-game',
    title: 'Controls and input',
    description: 'How buttons, pointers and sticks translate into actions.',
    Icon: IconDeviceGamepad,
    terms: controlsGameTerms,
  },
  {
    slug: 'movement',
    title: 'Movement and physics',
    description: 'Steering, jumping, contact and momentum.',
    Icon: IconRun,
    terms: movementTerms,
  },
  {
    slug: 'combat',
    title: 'Combat and damage',
    description: 'When attacks connect and how defenders can respond.',
    Icon: IconSwords,
    terms: combatTerms,
  },
  {
    slug: 'game-feel',
    title: 'Game feel',
    description:
      'How play feels in the moment, from a tiny pickup to a heavy landing.',
    Icon: IconBolt,
    terms: gameFeelTerms,
  },
  {
    slug: 'animation',
    title: 'Character animation',
    description: 'How poses, movement and physics work together.',
    Icon: IconWalk,
    terms: animationTerms,
  },
  {
    slug: 'enemies',
    title: 'Enemies and encounters',
    description: 'How opponents sense, decide, move and fight.',
    Icon: IconRobot,
    terms: enemiesTerms,
  },
  {
    slug: 'fun',
    title: 'Fun and motivation',
    description: 'How challenge, choices and feedback shape the experience.',
    Icon: IconConfetti,
    terms: funTerms,
  },
  {
    slug: 'progression',
    title: 'Progression and economy',
    description: 'What players earn, spend, unlock and keep.',
    Icon: IconCoins,
    terms: progressionTerms,
  },
  {
    slug: 'multiplayer',
    title: 'Multiplayer',
    description:
      'Who plays together and what happens when someone joins or leaves.',
    Icon: IconUsers,
    terms: multiplayerTerms,
  },
];

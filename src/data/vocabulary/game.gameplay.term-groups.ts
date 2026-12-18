import {
  IconConfetti,
  IconDeviceGamepad,
  IconDeviceGamepad2,
  IconSwords,
  IconUsers,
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
import * as termModel from '@/models/term.model';
import type { TermGroup } from '@/types/vocabulary.types';

export const gameplayTermGroups: TermGroup[] = [
  {
    slug: 'genres',
    title: 'Game types and rules',
    description:
      'How a game is structured, what players can do and how they win.',
    Icon: IconDeviceGamepad2,
    terms: [
      ...termModel.withIdsFrom(genresTerms, 'genres'),
      ...termModel.withIdsFrom(rulesTerms, 'rules'),
    ],
  },
  {
    slug: 'controls-game',
    title: 'Controls and game feel',
    description:
      'How input becomes movement, and how every jump, hit and landing feels.',
    Icon: IconDeviceGamepad,
    terms: [
      ...termModel.withIdsFrom(controlsGameTerms, 'controls-game'),
      ...termModel.withIdsFrom(movementTerms, 'movement'),
      ...termModel.withIdsFrom(gameFeelTerms, 'game-feel'),
    ],
  },
  {
    slug: 'combat',
    title: 'Combat and characters',
    description:
      'How characters move, attack and react, and how enemies decide what to do.',
    Icon: IconSwords,
    terms: [
      ...termModel.withIdsFrom(combatTerms, 'combat'),
      ...termModel.withIdsFrom(enemiesTerms, 'enemies'),
      ...termModel.withIdsFrom(animationTerms, 'animation'),
    ],
  },
  {
    slug: 'fun',
    title: 'Motivation and progression',
    description: 'How challenge, rewards and unlocks keep players coming back.',
    Icon: IconConfetti,
    terms: [
      ...termModel.withIdsFrom(funTerms, 'fun'),
      ...termModel.withIdsFrom(progressionTerms, 'progression'),
    ],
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

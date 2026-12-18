import {
  IconBrush,
  IconMap,
  IconPointer,
  IconSun,
  IconTexture,
  IconViewfinder,
  IconVolume,
} from '@tabler/icons-react';

import { levelsTerms } from './terms/levels.terms';
import { gameCameraTerms } from './terms/game-camera.terms';
import { artTerms } from './terms/art.terms';
import { spritesTerms } from './terms/sprites.terms';
import { interfaceTerms } from './terms/interface.terms';
import { accessTerms } from './terms/access.terms';
import { natureTerms } from './terms/nature.terms';
import { lightTerms } from './terms/light.terms';
import { shadowsTerms } from './terms/shadows.terms';
import { materialsTerms } from './terms/materials.terms';
import { reflectionsTerms } from './terms/reflections.terms';
import { atmosphereTerms } from './terms/atmosphere.terms';
import { cameraTerms } from './terms/camera.terms';
import { audioTerms } from './terms/audio.terms';
import * as termModel from '@/models/term.model';
import type { TermGroup } from '@/types/vocabulary.types';

export const worldTermGroups: TermGroup[] = [
  {
    slug: 'levels',
    title: 'Levels and environments',
    description:
      'How routes and encounters guide the player, and how terrain, sky and water set the scene.',
    Icon: IconMap,
    terms: [
      ...termModel.withIdsFrom(levelsTerms, 'levels'),
      ...termModel.withIdsFrom(natureTerms, 'nature'),
      ...termModel.withIdsFrom(atmosphereTerms, 'atmosphere'),
    ],
  },
  {
    slug: 'game-camera',
    title: 'Cameras and lenses',
    description:
      'How the view follows the player and how lens and colour treatment shape the image.',
    Icon: IconViewfinder,
    terms: [
      ...termModel.withIdsFrom(gameCameraTerms, 'game-camera'),
      ...termModel.withIdsFrom(cameraTerms, 'camera'),
    ],
  },
  {
    slug: 'art',
    title: 'Art and effects',
    description:
      'How a game finds its look and how images become moving characters and layered worlds.',
    Icon: IconBrush,
    terms: [
      ...termModel.withIdsFrom(artTerms, 'art'),
      ...termModel.withIdsFrom(spritesTerms, 'sprites'),
    ],
  },
  {
    slug: 'interface',
    title: 'Interface and accessibility',
    description:
      'How players read the game, operate its menus and adapt it to how they play.',
    Icon: IconPointer,
    terms: [
      ...termModel.withIdsFrom(interfaceTerms, 'interface'),
      ...termModel.withIdsFrom(accessTerms, 'access'),
    ],
  },
  {
    slug: 'light',
    title: 'Light and shadow',
    description:
      'How a scene is lit, where shadows fall and what shows up in reflections.',
    Icon: IconSun,
    terms: [
      ...termModel.withIdsFrom(lightTerms, 'light'),
      ...termModel.withIdsFrom(shadowsTerms, 'shadows'),
      ...termModel.withIdsFrom(reflectionsTerms, 'reflections'),
    ],
  },
  {
    slug: 'materials',
    title: 'Materials and surfaces',
    description: 'How surfaces reflect, transmit and wear.',
    Icon: IconTexture,
    terms: materialsTerms,
  },
  {
    slug: 'audio',
    title: 'Audio',
    description:
      'How sounds locate events, signal change and make room for each other.',
    Icon: IconVolume,
    terms: audioTerms,
  },
];

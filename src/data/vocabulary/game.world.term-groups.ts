import {
  IconAccessible,
  IconBrush,
  IconCamera,
  IconCloudFog,
  IconFlipVertical,
  IconGridDots,
  IconMap,
  IconPointer,
  IconShadow,
  IconSun,
  IconTexture,
  IconTrees,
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
import type { TermGroup } from '@/types/vocabulary.types';

export const worldTermGroups: TermGroup[] = [
  {
    slug: 'levels',
    title: 'Level design',
    description: 'How routes, obstacles and encounters guide the player.',
    Icon: IconMap,
    terms: levelsTerms,
  },
  {
    slug: 'game-camera',
    title: 'Gameplay camera',
    description: 'What players see and how the view follows them.',
    Icon: IconViewfinder,
    terms: gameCameraTerms,
  },
  {
    slug: 'art',
    title: 'Game art styles',
    description: 'How the same scene can look in different games.',
    Icon: IconBrush,
    terms: artTerms,
  },
  {
    slug: 'sprites',
    title: '2D art and effects',
    description: 'How images become moving characters and layered worlds.',
    Icon: IconGridDots,
    terms: spritesTerms,
  },
  {
    slug: 'interface',
    title: 'Interface',
    description: 'How players read the game and operate its menus.',
    Icon: IconPointer,
    terms: interfaceTerms,
  },
  {
    slug: 'access',
    title: 'Game accessibility',
    description: 'Different ways to control, perceive and pace a game.',
    Icon: IconAccessible,
    terms: accessTerms,
  },
  {
    slug: 'nature',
    title: 'Nature and terrain',
    description: 'How places grow, change and fit together.',
    Icon: IconTrees,
    terms: natureTerms,
  },
  {
    slug: 'light',
    title: 'Light',
    description: 'How a scene is lit and how light travels between surfaces.',
    Icon: IconSun,
    terms: lightTerms,
  },
  {
    slug: 'shadows',
    title: 'Shadows and darkness',
    description: 'How shadows show distance, contact and depth.',
    Icon: IconShadow,
    terms: shadowsTerms,
  },
  {
    slug: 'materials',
    title: 'Materials and surfaces',
    description: 'How surfaces reflect, transmit and wear.',
    Icon: IconTexture,
    terms: materialsTerms,
  },
  {
    slug: 'reflections',
    title: 'Reflections',
    description: 'What appears in mirrors, water and polished materials.',
    Icon: IconFlipVertical,
    terms: reflectionsTerms,
  },
  {
    slug: 'atmosphere',
    title: 'Sky, air and water',
    description: 'Weather, visibility and the look of water.',
    Icon: IconCloudFog,
    terms: atmosphereTerms,
  },
  {
    slug: 'camera',
    title: 'Lenses and colour',
    description: 'How a virtual lens and colour treatment shape the image.',
    Icon: IconCamera,
    terms: cameraTerms,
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

import {
  IconBolt,
  IconCamera,
  IconChecklist,
  IconCloudFog,
  IconConfetti,
  IconDeviceGamepad2,
  IconFlipVertical,
  IconGauge,
  IconNetwork,
  IconPointer,
  IconPolygon,
  IconShadow,
  IconShieldCheck,
  IconSun,
  IconTexture,
  IconTrees,
  IconVolume,
} from '@tabler/icons-react';

import { designTermGroups } from './design.term-groups';
import { gamificationTermGroups } from './gamification.term-groups';
import { illustrationTermGroups } from './illustration.term-groups';
import { gameFeelTerms } from './terms/game-feel.terms';
import { funTerms } from './terms/fun.terms';
import { responsivenessTerms } from './terms/responsiveness.terms';
import { interfaceTerms } from './terms/interface.terms';
import { multiplayerTerms } from './terms/multiplayer.terms';
import { systemsTerms } from './terms/systems.terms';
import { performanceTerms } from './terms/performance.terms';
import { lightTerms } from './terms/light.terms';
import { shadowTerms } from './terms/shadows.terms';
import { materialTerms } from './terms/materials.terms';
import { reflectionTerms } from './terms/reflections.terms';
import { atmosphereTerms } from './terms/atmosphere.terms';
import { cameraTerms } from './terms/camera.terms';
import { geometryTerms } from './terms/geometry.terms';
import { natureTerms } from './terms/nature.terms';
import { audioTerms } from './terms/audio.terms';
import { productionTerms } from './terms/production.terms';
import type {
  TermGroup,
  VocabularySectionSlug,
} from '@/types/vocabulary.types';

const gameTermGroups: TermGroup[] = [
  {
    slug: 'game-feel',
    title: 'Game feel',
    description: 'How controls, camera and motion make play feel good.',
    Icon: IconDeviceGamepad2,
    terms: gameFeelTerms,
  },
  {
    slug: 'fun',
    title: 'Fun and motivation',
    description: 'Why players keep playing and where they want to go.',
    Icon: IconConfetti,
    terms: funTerms,
  },
  {
    slug: 'responsiveness',
    title: 'Responsiveness',
    description: 'Keeping waits short, or making them feel short.',
    Icon: IconBolt,
    terms: responsivenessTerms,
  },
  {
    slug: 'interface',
    title: 'Interface',
    description: 'Menus, HUDs and the laws behind them.',
    Icon: IconPointer,
    terms: interfaceTerms,
  },
  {
    slug: 'multiplayer',
    title: 'Multiplayer',
    description: 'Hiding latency and keeping everyone in sync.',
    Icon: IconNetwork,
    terms: multiplayerTerms,
  },
  {
    slug: 'systems',
    title: 'Systems correctness',
    description: 'Proving the simulation does what it should.',
    Icon: IconShieldCheck,
    terms: systemsTerms,
  },
  {
    slug: 'performance',
    title: 'Performance',
    description: 'Fitting every frame into its budget.',
    Icon: IconGauge,
    terms: performanceTerms,
  },
  {
    slug: 'light',
    title: 'Light',
    description: 'How light is simulated, stored and sampled.',
    Icon: IconSun,
    terms: lightTerms,
  },
  {
    slug: 'shadows',
    title: 'Shadows and darkness',
    description: 'Where light can’t reach.',
    Icon: IconShadow,
    terms: shadowTerms,
  },
  {
    slug: 'materials',
    title: 'Materials and surfaces',
    description: 'How surfaces react to light.',
    Icon: IconTexture,
    terms: materialTerms,
  },
  {
    slug: 'reflections',
    title: 'Reflections',
    description: 'Mirrors, puddles and shiny things.',
    Icon: IconFlipVertical,
    terms: reflectionTerms,
  },
  {
    slug: 'atmosphere',
    title: 'Sky, air and water',
    description: 'Skies, fog, weather and oceans.',
    Icon: IconCloudFog,
    terms: atmosphereTerms,
  },
  {
    slug: 'camera',
    title: 'Camera',
    description: 'Exposure, lenses and the post-processing chain.',
    Icon: IconCamera,
    terms: cameraTerms,
  },
  {
    slug: 'geometry',
    title: 'Geometry and detail',
    description: 'Meshes, transparency, hair and cloth.',
    Icon: IconPolygon,
    terms: geometryTerms,
  },
  {
    slug: 'nature',
    title: 'Nature',
    description: 'Foliage, terrain and the rules that grow them.',
    Icon: IconTrees,
    terms: natureTerms,
  },
  {
    slug: 'audio',
    title: 'Audio',
    description: 'How sound places you in the world.',
    Icon: IconVolume,
    terms: audioTerms,
  },
  {
    slug: 'production',
    title: 'Production and quality',
    description: 'Shipping it well and keeping it that way.',
    Icon: IconChecklist,
    terms: productionTerms,
  },
];

export const sectionTermGroups = {
  design: designTermGroups,
  game: gameTermGroups,
  illustration: illustrationTermGroups,
  gamification: gamificationTermGroups,
} satisfies Record<VocabularySectionSlug, TermGroup[]>;

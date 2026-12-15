import {
  IconAccessible,
  IconBolt,
  IconBox,
  IconBoxMultiple,
  IconBulb,
  IconCamera,
  IconChecklist,
  IconCloudFog,
  IconCompass,
  IconConfetti,
  IconDeviceGamepad2,
  IconDevices,
  IconDiamond,
  IconFlipVertical,
  IconGauge,
  IconLayoutGrid,
  IconLetterCase,
  IconNetwork,
  IconPalette,
  IconPencil,
  IconPointer,
  IconPolygon,
  IconShadow,
  IconShieldCheck,
  IconSparkles,
  IconStack2,
  IconSun,
  IconTexture,
  IconTrees,
  IconTypography,
  IconVolume,
} from '@tabler/icons-react';

import { layoutTerms } from './terms/layout.terms';
import { typographyTerms } from './terms/typography.terms';
import { colourTerms } from './terms/colour.terms';
import { depthTerms } from './terms/depth.terms';
import { componentTerms } from './terms/components.terms';
import { motionTerms } from './terms/motion.terms';
import { uxPrincipleTerms } from './terms/ux-principles.terms';
import { navigationTerms } from './terms/navigation.terms';
import { copyTerms } from './terms/copy.terms';
import { responsiveTerms } from './terms/responsive.terms';
import { accessibilityTerms } from './terms/accessibility.terms';
import { polishTerms } from './terms/polish.terms';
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
import { threeDLookingTerms } from './terms/three-d-looking.terms';
import { lineArtTerms } from './terms/line-art.terms';
import type {
  TermGroup,
  VocabularySectionSlug,
} from '@/types/vocabulary.types';

const designTermGroups: TermGroup[] = [
  {
    slug: 'layout',
    title: 'Layout and spacing',
    description: 'Where things sit and how much room they get.',
    Icon: IconLayoutGrid,
    terms: layoutTerms,
  },
  {
    slug: 'typography',
    title: 'Typography',
    description: 'How text is set, sized and spaced.',
    Icon: IconTypography,
    terms: typographyTerms,
  },
  {
    slug: 'colour',
    title: 'Colour',
    description: 'Picking, naming and limiting colour.',
    Icon: IconPalette,
    terms: colourTerms,
  },
  {
    slug: 'depth',
    title: 'Depth and surface',
    description: 'How surfaces stack, separate and catch light.',
    Icon: IconStack2,
    terms: depthTerms,
  },
  {
    slug: 'components',
    title: 'Components and states',
    description: 'The building blocks and every state they can be in.',
    Icon: IconBox,
    terms: componentTerms,
  },
  {
    slug: 'motion',
    title: 'Interaction and motion',
    description: 'How things move and respond.',
    Icon: IconSparkles,
    terms: motionTerms,
  },
  {
    slug: 'ux-principles',
    title: 'UX principles',
    description: 'The laws and habits behind good decisions.',
    Icon: IconBulb,
    terms: uxPrincipleTerms,
  },
  {
    slug: 'navigation',
    title: 'Navigation and structure',
    description: 'How people find their way around.',
    Icon: IconCompass,
    terms: navigationTerms,
  },
  {
    slug: 'copy',
    title: 'Copy',
    description: 'The words on the interface.',
    Icon: IconLetterCase,
    terms: copyTerms,
  },
  {
    slug: 'responsive',
    title: 'Responsive',
    description: 'Adapting to every screen and input.',
    Icon: IconDevices,
    terms: responsiveTerms,
  },
  {
    slug: 'accessibility',
    title: 'Accessibility',
    description: 'Making it work for everyone.',
    Icon: IconAccessible,
    terms: accessibilityTerms,
  },
  {
    slug: 'polish',
    title: 'Polish and quality',
    description: 'The last 10% that makes it feel finished.',
    Icon: IconDiamond,
    terms: polishTerms,
  },
];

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

const illustrationTermGroups: TermGroup[] = [
  {
    slug: 'line-art',
    title: 'Line art',
    description:
      'Drawings made only of lines, from patent plates to notebook sketches.',
    Icon: IconPencil,
    terms: lineArtTerms,
  },
  {
    slug: '3d-looking',
    title: '3D-looking',
    description:
      'Ways to suggest depth with soft shading, polygon faces, cubes or pixels.',
    Icon: IconBoxMultiple,
    terms: threeDLookingTerms,
  },
];

export const sectionTermGroups = {
  design: designTermGroups,
  game: gameTermGroups,
  illustration: illustrationTermGroups,
} satisfies Record<VocabularySectionSlug, TermGroup[]>;

import {
  IconChecklist,
  IconClock,
  IconFocus2,
  IconGauge,
  IconNetwork,
  IconPlant,
  IconPolygon,
  IconSettings,
} from '@tabler/icons-react';

import { systemsTerms } from './terms/systems.terms';
import { generationTerms } from './terms/generation.terms';
import { responsivenessTerms } from './terms/responsiveness.terms';
import { netcodeTerms } from './terms/netcode.terms';
import { performanceTerms } from './terms/performance.terms';
import { geometryTerms } from './terms/geometry.terms';
import { qualityTerms } from './terms/quality.terms';
import { productionTerms } from './terms/production.terms';
import type { TermGroup } from '@/types/vocabulary.types';

export const technicalTermGroups: TermGroup[] = [
  {
    slug: 'systems',
    title: 'Game simulation',
    description:
      'The update loop, time and the state needed to reproduce a run.',
    Icon: IconSettings,
    terms: systemsTerms,
  },
  {
    slug: 'generation',
    title: 'Procedural worlds',
    description:
      'How generators create variation without breaking the rules of play.',
    Icon: IconPlant,
    terms: generationTerms,
  },
  {
    slug: 'responsiveness',
    title: 'Responsiveness',
    description:
      'Where input delay comes from and how to make waits understandable.',
    Icon: IconClock,
    terms: responsivenessTerms,
  },
  {
    slug: 'netcode',
    title: 'Netcode',
    description:
      'How machines share time, inputs and a consistent view of play.',
    Icon: IconNetwork,
    terms: netcodeTerms,
  },
  {
    slug: 'performance',
    title: 'Performance',
    description: 'Measuring frame delivery and deciding where to spend work.',
    Icon: IconGauge,
    terms: performanceTerms,
  },
  {
    slug: 'geometry',
    title: 'Geometry and detail',
    description: 'How objects take shape and move.',
    Icon: IconPolygon,
    terms: geometryTerms,
  },
  {
    slug: 'quality',
    title: 'Image quality',
    description:
      'Recognising jagged edges, flicker, ghosting and texture blur.',
    Icon: IconFocus2,
    terms: qualityTerms,
  },
  {
    slug: 'production',
    title: 'Production and testing',
    description: 'How to prototype, evaluate, debug and ship a game.',
    Icon: IconChecklist,
    terms: productionTerms,
  },
];

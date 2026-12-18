import {
  IconChecklist,
  IconGauge,
  IconNetwork,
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
import * as termModel from '@/models/term.model';
import type { TermGroup } from '@/types/vocabulary.types';

export const technicalTermGroups: TermGroup[] = [
  {
    slug: 'systems',
    title: 'Simulation and generation',
    description:
      'The update loop, the state behind a run and how generators create variation without breaking play.',
    Icon: IconSettings,
    terms: [
      ...termModel.withIdsFrom(systemsTerms, 'systems'),
      ...termModel.withIdsFrom(generationTerms, 'generation'),
    ],
  },
  {
    slug: 'responsiveness',
    title: 'Latency and netcode',
    description:
      'Where input delay comes from and how machines share a consistent view of play.',
    Icon: IconNetwork,
    terms: [
      ...termModel.withIdsFrom(responsivenessTerms, 'responsiveness'),
      ...termModel.withIdsFrom(netcodeTerms, 'netcode'),
    ],
  },
  {
    slug: 'performance',
    title: 'Performance and image quality',
    description:
      'Measuring frame delivery, shaping objects and spotting jagged edges, flicker and blur.',
    Icon: IconGauge,
    terms: [
      ...termModel.withIdsFrom(performanceTerms, 'performance'),
      ...termModel.withIdsFrom(geometryTerms, 'geometry'),
      ...termModel.withIdsFrom(qualityTerms, 'quality'),
    ],
  },
  {
    slug: 'production',
    title: 'Production and testing',
    description: 'How to prototype, evaluate, debug and ship a game.',
    Icon: IconChecklist,
    terms: productionTerms,
  },
];

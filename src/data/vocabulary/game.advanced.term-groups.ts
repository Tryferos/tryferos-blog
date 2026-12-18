import { IconBulb, IconCpu, IconServer } from '@tabler/icons-react';

import { simulationTerms } from './terms/simulation.terms';
import { servicesTerms } from './terms/services.terms';
import { gpuTerms } from './terms/gpu.terms';
import { renderingTerms } from './terms/rendering.terms';
import { surfaceTechTerms } from './terms/surface-tech.terms';
import * as termModel from '@/models/term.model';
import type { TermGroup } from '@/types/vocabulary.types';

export const advancedTermGroups: TermGroup[] = [
  {
    slug: 'simulation',
    title: 'Engine internals',
    description:
      'Data layout, precision and how graphics hardware schedules and draws work.',
    Icon: IconCpu,
    terms: [
      ...termModel.withIdsFrom(simulationTerms, 'simulation'),
      ...termModel.withIdsFrom(gpuTerms, 'gpu'),
    ],
  },
  {
    slug: 'services',
    title: 'Online services',
    description:
      'What happens when players and servers change shared state at once.',
    Icon: IconServer,
    terms: servicesTerms,
  },
  {
    slug: 'rendering',
    title: 'Rendering internals',
    description:
      'How renderers sample light and represent material response and detail.',
    Icon: IconBulb,
    terms: [
      ...termModel.withIdsFrom(renderingTerms, 'rendering'),
      ...termModel.withIdsFrom(surfaceTechTerms, 'surface-tech'),
    ],
  },
];

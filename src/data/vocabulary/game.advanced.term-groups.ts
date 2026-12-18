import {
  IconBulb,
  IconCircuitCell,
  IconCpu,
  IconLayersSubtract,
  IconServer,
} from '@tabler/icons-react';

import { simulationTerms } from './terms/simulation.terms';
import { servicesTerms } from './terms/services.terms';
import { gpuTerms } from './terms/gpu.terms';
import { renderingTerms } from './terms/rendering.terms';
import { surfaceTechTerms } from './terms/surface-tech.terms';
import type { TermGroup } from '@/types/vocabulary.types';

export const advancedTermGroups: TermGroup[] = [
  {
    slug: 'simulation',
    title: 'Simulation internals',
    description:
      'Data layout, precision and the cost of updating many entities.',
    Icon: IconCpu,
    terms: simulationTerms,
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
    slug: 'gpu',
    title: 'GPU performance',
    description: 'How graphics hardware schedules, selects and draws work.',
    Icon: IconCircuitCell,
    terms: gpuTerms,
  },
  {
    slug: 'rendering',
    title: 'Light transport',
    description: 'How renderers sample and reuse light.',
    Icon: IconBulb,
    terms: renderingTerms,
  },
  {
    slug: 'surface-tech',
    title: 'Surface models',
    description: 'How renderers represent material response and detail.',
    Icon: IconLayersSubtract,
    terms: surfaceTechTerms,
  },
];

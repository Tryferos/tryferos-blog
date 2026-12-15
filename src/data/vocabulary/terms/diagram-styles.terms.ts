import {
  statisticsUseCases,
  flowchartUseCases,
  topographicUseCases,
  constellationUseCases,
} from '@/data/vocabulary/illustration.use-cases';
import { showcaseExample } from '@/lib/showcase-example';
import type { Term } from '@/types/vocabulary.types';

export const diagramStyleTerms: Term[] = [
  {
    name: 'Infographic',
    meaning:
      'Charts, labels and illustrations work together to explain a finding at a glance.',
    example: showcaseExample('infographic', statisticsUseCases),
  },
  {
    name: 'Isotype / pictogram',
    meaning:
      'Repeated symbols show quantities. Each symbol stands for the same number of people or things.',
    example: showcaseExample('isotype-pictogram', statisticsUseCases),
  },
  {
    name: 'Flowchart / schematic',
    meaning:
      'Arrows connect steps in a process. A decision splits the path into different outcomes.',
    example: showcaseExample('flowchart-schematic', flowchartUseCases),
  },
  {
    name: 'Topographic / contour map',
    meaning:
      'Each line connects points at the same elevation. Closely spaced lines show a steeper slope.',
    example: showcaseExample('topographic-contour-map', topographicUseCases),
  },
  {
    name: 'Constellation / star chart',
    meaning:
      'Dots mark the positions of stars, and fine lines connect them into recognizable figures.',
    example: showcaseExample('constellation-star-chart', constellationUseCases),
  },
];

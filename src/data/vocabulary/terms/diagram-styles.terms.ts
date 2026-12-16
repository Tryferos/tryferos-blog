import { showcaseExample } from '@/lib/showcase-example';
import type { Term } from '@/types/vocabulary.types';

export const diagramStyleTerms: Term[] = [
  {
    name: 'Infographic',
    meaning:
      'Labels and illustrations work together to explain a comparison or process at a glance.',
    example: showcaseExample('infographic', [
      { slug: 'commute', label: 'Commuter comparison' },
      { slug: 'water-cycle', label: 'Water cycle' },
    ]),
  },
  {
    name: 'Isotype / pictogram',
    meaning:
      'Repeated symbols show quantities. Each symbol stands for the same number of people or things.',
    example: showcaseExample('isotype-pictogram', [
      { slug: 'visitors', label: 'Share of first-time visitors' },
      { slug: 'parks', label: 'Tree counts by park' },
    ]),
  },
  {
    name: 'Flowchart / schematic',
    meaning:
      'Arrows connect steps in a process. A decision splits the path into different outcomes.',
    example: showcaseExample('flowchart-schematic', [
      { slug: 'draft', label: 'Revision loop' },
      { slug: 'triage', label: 'Three-way decision' },
    ]),
  },
  {
    name: 'Topographic / contour map',
    meaning:
      'Each line connects points at the same elevation. Closely spaced lines show a steeper slope.',
    example: showcaseExample('topographic-contour-map', [
      { slug: 'island', label: 'Steep and gentle slopes' },
      { slug: 'saddle', label: 'Saddle between peaks' },
    ]),
  },
  {
    name: 'Constellation / star chart',
    meaning:
      'Dots mark the positions of stars, and fine lines connect them into recognizable figures.',
    example: showcaseExample('constellation-star-chart', [
      { slug: 'voyager', label: 'Sailboat in profile' },
      { slug: 'fox', label: 'Fox seen head-on' },
    ]),
  },
];

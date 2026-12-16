import { showcaseExample } from '@/lib/showcase-example';
import type { Term } from '@/types/vocabulary.types';

export const diagramStyleTerms: Term[] = [
  {
    name: 'Infographic',
    meaning:
      'Labels and illustrations work together to explain a comparison or process at a glance.',
    example: showcaseExample('infographic', [
      { slug: 'commuter-data-dashboard', label: 'Commuter data dashboard' },
      { slug: 'science-lesson', label: 'Science lesson' },
    ]),
  },
  {
    name: 'Isotype / pictogram',
    meaning:
      'Repeated symbols show quantities. Each symbol stands for the same number of people or things.',
    example: showcaseExample('isotype-pictogram', [
      { slug: 'attendance-analytics', label: 'Attendance analytics' },
      { slug: 'tree-planting-report', label: 'Tree planting report' },
    ]),
  },
  {
    name: 'Flowchart / schematic',
    meaning:
      'Arrows connect steps in a process. A decision splits the path into different outcomes.',
    example: showcaseExample('flowchart-schematic', [
      { slug: 'product-documentation', label: 'Product documentation' },
      { slug: 'support-automation', label: 'Support automation' },
    ]),
  },
  {
    name: 'Topographic / contour map',
    meaning:
      'Each line connects points at the same elevation. Closely spaced lines show a steeper slope.',
    example: showcaseExample('topographic-contour-map', [
      { slug: 'hiking-route-planner', label: 'Hiking route planner' },
      { slug: 'geography-lesson', label: 'Geography lesson' },
    ]),
  },
  {
    name: 'Constellation / star chart',
    meaning:
      'Dots mark the positions of stars, and fine lines connect them into recognizable figures.',
    example: showcaseExample('constellation-star-chart', [
      { slug: 'interactive-sky-guide', label: 'Interactive sky guide' },
      { slug: 'stargazing-challenge', label: 'Stargazing challenge' },
    ]),
  },
];

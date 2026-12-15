import { handDrawnUseCases } from '@/data/vocabulary/illustration.use-cases';
import { showcaseExample } from '@/lib/showcase-example';
import type { Term } from '@/types/vocabulary.types';

export const handDrawnTerms: Term[] = [
  {
    name: 'Sketch / doodle',
    meaning:
      'Loose, overlapping pencil strokes capture a subject in a few quick marks.',
    example: showcaseExample('sketch-doodle', handDrawnUseCases),
  },
  {
    name: 'Ink wash',
    meaning:
      'Diluted ink creates soft greys that deepen where brushstrokes overlap.',
    example: showcaseExample('ink-wash', handDrawnUseCases),
  },
  {
    name: 'Watercolour',
    meaning:
      'Transparent washes let the paper show through, with soft edges where wet colours meet.',
    example: showcaseExample('watercolour', handDrawnUseCases),
  },
  {
    name: 'Marker rendering',
    meaning:
      'Broad strokes of colour overlap in visible bands, often alongside precise pen outlines.',
    example: showcaseExample('marker-rendering', handDrawnUseCases),
  },
  {
    name: 'Field notes / naturalist plate',
    meaning:
      'An observational drawing with labels that point out the features of a specimen.',
    example: showcaseExample('field-notes-naturalist-plate', handDrawnUseCases),
  },
];

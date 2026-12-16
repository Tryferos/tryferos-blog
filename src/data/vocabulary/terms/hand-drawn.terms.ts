import { showcaseExample } from '@/lib/showcase-example';
import type { Term } from '@/types/vocabulary.types';

export const handDrawnTerms: Term[] = [
  {
    name: 'Sketch / doodle',
    meaning:
      'Quick outlines and a few strokes of shading suggest the shape of a subject.',
    example: showcaseExample('sketch-doodle', [
      { slug: 'nature-journal', label: 'Hatching under mushroom caps' },
      { slug: 'travel-postcard', label: 'Loose lines in the waves' },
    ]),
  },
  {
    name: 'Ink wash',
    meaning:
      'Diluted ink creates soft greys that deepen where brushstrokes overlap.',
    example: showcaseExample('ink-wash', [
      { slug: 'museum-poster', label: 'Dark washes on butterfly wings' },
      { slug: 'tea-packaging', label: 'Pale washes on leaves' },
    ]),
  },
  {
    name: 'Watercolour',
    meaning:
      'Transparent washes let the paper show through, with soft edges where wet colours meet.',
    example: showcaseExample('watercolour', [
      { slug: 'recipe-card', label: 'Translucent lemon slices' },
      { slug: 'bird-guide', label: 'Blended colours on a robin' },
    ]),
  },
  {
    name: 'Marker rendering',
    meaning:
      'Broad strokes of colour overlap in visible bands, often alongside precise pen outlines.',
    example: showcaseExample('marker-rendering', [
      { slug: 'travel-postcard', label: 'Broad strokes across the cliffs' },
      { slug: 'museum-poster', label: 'Striped butterfly wings' },
    ]),
  },
  {
    name: 'Field notes / naturalist plate',
    meaning:
      'An observational drawing with labels that point out the features of a specimen.',
    example: showcaseExample('field-notes-naturalist-plate', [
      { slug: 'bird-guide', label: 'Robin plumage' },
      { slug: 'nature-journal', label: 'Mushroom anatomy' },
    ]),
  },
];

import { showcaseExample } from '@/lib/showcase-example';
import type { Term } from '@/types/vocabulary.types';

export const handDrawnTerms: Term[] = [
  {
    name: 'Sketch / doodle',
    meaning:
      'Quick outlines and a few strokes of shading suggest the shape of a subject.',
    example: showcaseExample('sketch-doodle', [
      { slug: 'task-list-empty-state', label: 'Task list empty state' },
      { slug: 'drawing-tutorial', label: 'Drawing tutorial' },
    ]),
  },
  {
    name: 'Ink wash',
    meaning:
      'Diluted ink creates soft greys that deepen where brushstrokes overlap.',
    example: showcaseExample('ink-wash', [
      { slug: 'meditation-session', label: 'Meditation session' },
      { slug: 'mindfulness-onboarding', label: 'Mindfulness onboarding' },
    ]),
  },
  {
    name: 'Watercolour',
    meaning:
      'Transparent washes let the paper show through, with soft edges where wet colours meet.',
    example: showcaseExample('watercolour', [
      { slug: 'recipe-detail', label: 'Recipe detail' },
      { slug: 'digital-exhibition', label: 'Digital exhibition' },
    ]),
  },
  {
    name: 'Field notes / naturalist plate',
    meaning:
      'An observational drawing with labels that point out the features of a specimen.',
    example: showcaseExample('field-notes-naturalist-plate', [
      { slug: 'species-identification', label: 'Species identification' },
      { slug: 'nature-journal', label: 'Nature journal' },
    ]),
  },
];

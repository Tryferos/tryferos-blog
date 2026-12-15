import { showcaseExample } from '@/lib/showcase-example';
import type { Term } from '@/types/vocabulary.types';

export const threeDLookingTerms: Term[] = [
  {
    name: 'Claymorphism',
    meaning:
      'Rounded shapes with soft highlights and shadows that make them look like puffed-up clay.',
    example: showcaseExample('claymorphism'),
  },
  {
    name: 'Low-poly',
    meaning:
      'Flat polygon faces catch the light at different angles, giving the surface a faceted look.',
    example: showcaseExample('low-poly'),
  },
  {
    name: 'Voxel',
    meaning: 'Tiny cubes stacked in three dimensions, like pixels with depth.',
    example: showcaseExample('voxel'),
  },
  {
    name: 'Pixel art',
    meaning:
      'Pictures drawn one square at a time, with stepped edges like retro game sprites.',
    example: showcaseExample('pixel-art'),
  },
];

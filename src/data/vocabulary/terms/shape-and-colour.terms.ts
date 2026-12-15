import { shapeAndColourUseCases } from '@/data/vocabulary/illustration.use-cases';
import { showcaseExample } from '@/lib/showcase-example';
import type { Term } from '@/types/vocabulary.types';

export const shapeAndColourTerms: Term[] = [
  {
    name: 'Flat illustration',
    meaning:
      'Solid areas of colour define the shapes, with no shading or perspective to suggest depth.',
    example: showcaseExample('flat-illustration', shapeAndColourUseCases),
  },
  {
    name: 'Duotone',
    meaning:
      'Two colours carry the whole illustration, one for the darker areas and one for the lighter ones.',
    example: showcaseExample('duotone', shapeAndColourUseCases),
  },
  {
    name: 'Geometric',
    meaning:
      'Circles, triangles and other simple shapes fit together to form a picture.',
    example: showcaseExample('geometric', shapeAndColourUseCases),
  },
  {
    name: 'Isometric flat',
    meaning:
      'A three-dimensional view on a 30° grid, with a solid colour on each visible face.',
    example: showcaseExample('isometric-flat', shapeAndColourUseCases),
  },
  {
    name: 'Corporate Memphis',
    meaning:
      'Playful figures with tiny heads, oversized limbs and bold colours, often seen on tech websites.',
    example: showcaseExample('corporate-memphis', shapeAndColourUseCases),
  },
  {
    name: 'Bauhaus / Swiss',
    meaning:
      'A grid guides the placement of simple shapes, primary colours and open space.',
    example: showcaseExample('bauhaus-swiss', shapeAndColourUseCases),
  },
  {
    name: 'Gradient mesh',
    meaning:
      'Colours blend in several directions across a shape, creating soft pools of light and shade.',
    example: showcaseExample('gradient-mesh', shapeAndColourUseCases),
  },
];

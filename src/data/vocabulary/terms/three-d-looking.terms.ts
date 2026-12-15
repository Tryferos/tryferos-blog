import { threeDUseCases } from '@/data/vocabulary/illustration.use-cases';
import { showcaseExample } from '@/lib/showcase-example';
import type { Term } from '@/types/vocabulary.types';

export const threeDLookingTerms: Term[] = [
  {
    name: 'Claymorphism',
    meaning:
      'Rounded shapes with soft highlights and shadows that make them look like puffed-up clay.',
    example: showcaseExample('claymorphism', threeDUseCases),
  },
  {
    name: 'Low-poly',
    meaning:
      'Flat polygon faces catch the light at different angles, giving the surface a faceted look.',
    example: showcaseExample('low-poly', threeDUseCases),
  },
  {
    name: 'Voxel',
    meaning: 'Tiny cubes stacked in three dimensions, like pixels with depth.',
    example: showcaseExample('voxel', threeDUseCases),
  },
  {
    name: 'Pixel art',
    meaning:
      'Pictures drawn one square at a time, with stepped edges like retro game sprites.',
    example: showcaseExample('pixel-art', threeDUseCases),
  },
  {
    name: 'Isometric 3D',
    meaning:
      'A view from above where the three axes are equally spaced and parallel edges stay parallel.',
    example: showcaseExample('isometric-3d', threeDUseCases),
  },
  {
    name: 'Diorama',
    meaning:
      'A miniature scene where the subject, scenery and props share a small base.',
    example: showcaseExample('diorama', threeDUseCases),
  },
  {
    name: 'Toy-like 3D',
    meaning:
      'Chunky proportions, simple details and a smooth finish that make objects look like collectible toys.',
    example: showcaseExample('toy-like-3d', threeDUseCases),
  },
  {
    name: 'Inflated 3D',
    meaning:
      'Forms that bulge like air-filled balloons, with taut surfaces and pinched seams.',
    example: showcaseExample('inflated-3d', threeDUseCases),
  },
  {
    name: 'Abstract 3D',
    meaning:
      'An arrangement of shapes, colours and materials that suggests an idea without depicting it literally.',
    example: showcaseExample('abstract-3d', threeDUseCases),
  },
  {
    name: 'Extruded 3D',
    meaning:
      'A flat shape extended in one direction to give it depth and visible side faces.',
    example: showcaseExample('extruded-3d', threeDUseCases),
  },
  {
    name: 'Cel shading',
    meaning:
      'Hard-edged bands of light and shadow give a solid form a cartoon look.',
    example: showcaseExample('cel-shading', threeDUseCases),
  },
  {
    name: 'Photorealistic 3D',
    meaning:
      'Lighting, reflections and surface detail that make a render look like a photograph.',
    example: showcaseExample('photorealistic-3d', threeDUseCases),
  },
];

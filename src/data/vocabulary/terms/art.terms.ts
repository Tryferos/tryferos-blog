import type { Term } from '@/types/vocabulary.types';

export const artTerms: Term[] = [
  {
    name: 'Pixel art',
    related: { section: 'illustration', id: '3d-looking-pixel-art' },
    meaning:
      'Build crisp shapes from groups of pixels, often with a limited palette.',
  },
  {
    name: 'Low poly',
    meaning:
      'Use simple meshes with visible planes and distinctive silhouettes.',
  },
  {
    name: 'Cel / toon shading',
    related: { section: 'illustration', id: '3d-looking-cel-shading' },
    meaning:
      'Divide light into a few hard-edged bands, like painted animation cels.',
  },
  {
    name: 'Voxel art',
    related: { section: 'illustration', id: '3d-looking-voxel' },
    meaning: 'Build 3D objects from grid cells, often shown as cubes.',
  },
  {
    name: 'Hand-painted',
    meaning: 'Paint light, colour and texture directly onto a model’s surface.',
  },
  {
    name: 'Flat-shaded art',
    meaning: 'Give each face one shading direction to keep edges crisp.',
  },
  {
    name: 'Silhouette art',
    meaning: 'Separate solid character outlines from contrasting backgrounds.',
  },
  {
    name: 'Paper cutout',
    related: {
      section: 'illustration',
      id: 'texture-and-print-paper-cut-collage',
    },
    meaning: 'Layer thin shapes with visible edges and small cast shadows.',
  },
  {
    name: 'Diorama',
    meaning:
      'Frame a small scene like a miniature stage with a base and props.',
  },
  {
    name: 'Retro 3D',
    meaning:
      'Simple models, small textures and short views evoke early 3D games.',
  },
  {
    name: 'Stylised realism',
    meaning:
      'Mix believable lighting and materials with exaggerated shapes or colours.',
  },
  {
    name: 'Photorealism',
    meaning:
      'Match real scale, material response, lighting and lens behaviour to a photographic reference.',
  },
  {
    id: 'production-look-development',
    name: 'Look development',
    meaning:
      'Test how shapes, materials, lighting and camera choices work together in one scene.',
  },
];

import type { Term } from '@/types/vocabulary.types';

export const artTerms: Term[] = [
  {
    name: 'Pixel art',
    related: { section: 'illustration', id: '3d-looking-pixel-art' },
    meaning:
      'Build characters and environments from deliberate pixel clusters, often with a limited palette and crisp edges.',
  },
  {
    name: 'Low poly',
    meaning:
      'Use simple meshes with visible planes and distinctive silhouettes. Flat shading can emphasise each face.',
  },
  {
    name: 'Cel / toon shading',
    related: { section: 'illustration', id: '3d-looking-cel-shading' },
    meaning:
      'Divide light into a few hard-edged bands, like painted animation cels. Add outlines where shapes need separation.',
  },
  {
    name: 'Voxel art',
    related: { section: 'illustration', id: '3d-looking-voxel' },
    meaning:
      'Build volumes from cells in a 3D grid, often shown as exposed cubes that players can remove or place.',
  },
  {
    name: 'Hand-painted',
    meaning:
      'Use painted highlights, brush marks and colour variation to describe form directly on the surface.',
  },
  {
    name: 'Flat-shaded art',
    meaning:
      'Give each face a constant shading direction so changes between planes stay crisp, even on a detailed mesh.',
  },
  {
    name: 'Silhouette art',
    meaning:
      'Separate solid character outlines from contrasting backgrounds. Make the pose and facing direction legible without interior detail.',
  },
  {
    name: 'Paper cutout',
    related: {
      section: 'illustration',
      id: 'texture-and-print-paper-cut-collage',
    },
    meaning:
      'Layer thin shapes with visible edges and small cast shadows. Pivot separate limbs at their joints.',
  },
  {
    name: 'Diorama',
    meaning:
      'Frame a self-contained piece of the world like a miniature stage, with a visible base and carefully placed props.',
  },
  {
    name: 'Retro 3D',
    meaning:
      'Use sparse geometry, low-resolution textures and a short draw distance to evoke early 3D games.',
  },
  {
    name: 'Stylised realism',
    meaning:
      'Keep believable light and materials while exaggerating selected proportions, colours or silhouettes.',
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
      'Look development uses a representative scene to test how silhouettes, materials, lighting and camera choices fit together.',
  },
];

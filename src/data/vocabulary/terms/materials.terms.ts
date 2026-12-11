import type { Term } from '@/types/vocabulary.types';

export const materialTerms: Term[] = [
  {
    name: 'BRDF',
    meaning:
      'A function describing how a surface reflects light from each direction.',
  },
  {
    name: 'GGX / microfacet model',
    meaning:
      'Treating a surface as tiny mirrors whose spread sets its roughness.',
  },
  {
    name: 'Multi-scatter / energy compensation',
    meaning:
      'Adding back light lost between microfacets so rough surfaces don’t look too dark.',
  },
  {
    name: 'Clear coat',
    meaning: 'A thin glossy layer on top of a base material, like car paint.',
  },
  {
    name: 'Sheen',
    meaning: 'Soft rim highlights on fabrics like velvet.',
  },
  {
    name: 'Anisotropy',
    meaning:
      'Highlights stretched in one direction, as on brushed metal or hair.',
  },
  {
    name: 'Subsurface scattering (SSS)',
    meaning:
      'Light entering a surface, scattering inside and exiting nearby, as in skin or wax.',
  },
  {
    name: 'Translucency / transmission',
    meaning: 'Light passing through thin or clear materials.',
  },
  {
    name: 'Thin-film interference',
    meaning:
      'Rainbow colours from light bouncing inside very thin layers, like soap or oil.',
  },
  {
    name: 'Fresnel',
    meaning: 'Surfaces reflect more at grazing angles.',
  },
  {
    name: 'Roughness / metalness workflow',
    meaning:
      'Describing materials with base colour plus roughness and metalness maps.',
  },
  {
    name: 'Normal mapping',
    meaning: 'Faking surface detail by bending normals with a texture.',
  },
  {
    name: 'Parallax occlusion mapping (POM)',
    meaning:
      'Ray-marching a height map so surface detail appears to have real depth.',
  },
  {
    name: 'Displacement / tessellation',
    meaning:
      'Subdividing geometry and moving vertices for real surface relief.',
  },
  {
    name: 'Detail maps',
    meaning: 'A small tiling texture layered on top for close-up fine detail.',
  },
  {
    name: 'Triplanar mapping',
    meaning:
      'Projecting textures from three axes so they wrap without UV seams.',
  },
  {
    name: 'Texture bombing / anti-tiling',
    meaning:
      'Breaking up obvious texture repetition with random offsets and rotations.',
  },
  {
    name: 'Decals',
    meaning:
      'Projected images like dirt, cracks or signs placed onto surfaces.',
  },
  {
    name: 'Weathering / wear masks',
    meaning:
      'Masks that add rust, chips and grime where objects would really wear.',
  },
  {
    name: 'Wetness / puddles',
    meaning: 'Darker, glossier surfaces and pooled water when it rains.',
  },
  {
    name: 'Snow / dust accumulation',
    meaning: 'Snow or dust settling on upward-facing surfaces.',
  },
  {
    name: 'Texel density',
    meaning:
      'Texture pixels per metre, kept consistent so nothing looks blurrier than its neighbours.',
  },
  {
    name: 'Virtual texturing',
    meaning: 'Streaming only the texture pages actually visible on screen.',
  },
  {
    name: 'Scanned / photogrammetry materials',
    meaning: 'Materials captured from real-world photos.',
  },
  {
    name: 'Material layering / blending',
    meaning: 'Combining several materials by masks, like moss on stone.',
  },
];

import type { Term } from '@/types/vocabulary.types';

export const materialsTerms: Term[] = [
  {
    name: 'UV mapping / unwrapping',
    meaning:
      'Lay a mesh out in two dimensions so each surface point can sample a texture.',
  },
  {
    name: 'Flat vs smooth shading',
    meaning:
      'Flat shading gives each face a crisp edge. Smooth shading blends across faces.',
  },
  {
    id: 'materials-roughness-metalness-workflow',
    name: 'Base colour, roughness and metalness',
    meaning: 'Set colour, reflection sharpness and metallic response.',
    related: { section: 'game', id: 'light-pbr-physically-based-rendering' },
  },
  {
    name: 'Clear coat',
    meaning: 'A thin glossy layer on top of a base material, like car paint.',
  },
  { name: 'Sheen', meaning: 'Soft rim highlights on fabrics like velvet.' },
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
    id: 'materials-translucency-transmission',
    name: 'Transmission vs translucency',
    meaning:
      'Transmission lets light pass through. Translucency scatters it along the way.',
  },
  {
    name: 'Thin-film interference',
    meaning:
      'Rainbow colours from light bouncing inside very thin layers, like soap or oil.',
  },
  {
    name: 'Fresnel',
    meaning: 'Reflectance varies with viewing angle and material.',
  },
  {
    name: 'Normal mapping',
    meaning:
      'Use a texture to suggest bumps without changing the model’s outline.',
  },
  {
    id: 'materials-displacement-tessellation',
    name: 'Tessellation vs displacement',
    meaning:
      'Tessellation adds vertices. Displacement moves them to shape the surface.',
  },
  {
    name: 'Detail maps',
    meaning: 'A small tiling texture layered on top for close-up fine detail.',
  },
  {
    name: 'Triplanar mapping',
    meaning:
      'Project textures along three axes and blend them by surface orientation.',
  },
  {
    name: 'Texture bombing / anti-tiling',
    meaning:
      'Vary the placement, rotation or selection of patches to break up repeats.',
  },
  {
    name: 'Decals',
    meaning: 'Add a local mark like a crack, sign or footprint to a surface.',
  },
  {
    name: 'Weathering / wear masks',
    meaning:
      'Masks that add rust, chips and grime where objects would really wear.',
  },
  {
    id: 'materials-wetness-puddles',
    aliases: ['atmosphere-shoreline-wetness'],
    name: 'Wetness, puddles and shoreline wetness',
    meaning:
      'Darken damp areas, add shine and show reflections in pools of water.',
  },
  {
    name: 'Texel density',
    meaning:
      'Texture pixels per metre of surface, used to keep detail consistent.',
  },
  {
    id: 'materials-scanned-photogrammetry-materials',
    name: 'Scanned materials / photogrammetry',
    meaning: 'Use photographs to reconstruct shape or extract surface maps.',
  },
  {
    id: 'materials-material-layering-blending',
    aliases: ['materials-snow-dust-accumulation'],
    name: 'Material layering / accumulation masks',
    meaning: 'Use masks to place moss, snow or dust where it would collect.',
  },
];

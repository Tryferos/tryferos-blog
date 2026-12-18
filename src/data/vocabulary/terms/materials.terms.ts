import type { Term } from '@/types/vocabulary.types';

export const materialsTerms: Term[] = [
  {
    name: 'UV mapping / unwrapping',
    meaning:
      'Lay a mesh out in two dimensions so each surface point can sample a texture. Place seams where they are hard to see.',
  },
  {
    name: 'Flat vs smooth shading',
    meaning:
      'Use one normal per face for crisp planes or interpolate normals across vertices to make a surface look curved.',
  },
  {
    id: 'materials-roughness-metalness-workflow',
    name: 'Base colour, roughness and metalness',
    meaning:
      'Base colour supplies pigment or metallic reflection colour. Roughness controls highlight spread. Metalness selects between metal and non-metal responses.',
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
      'Transmission is light passing through a material. Translucency scatters transmitted light and softens the view through it.',
  },
  {
    name: 'Thin-film interference',
    meaning:
      'Rainbow colours from light bouncing inside very thin layers, like soap or oil.',
  },
  {
    name: 'Fresnel',
    meaning:
      'Reflectance varies with viewing angle and material. A pool often looks more reflective at a grazing angle.',
  },
  {
    name: 'Normal mapping',
    meaning:
      'Bend shading normals with a texture to suggest bumps while leaving the mesh silhouette unchanged.',
  },
  {
    id: 'materials-displacement-tessellation',
    name: 'Tessellation vs displacement',
    meaning:
      'Tessellation adds geometry. Displacement moves surface points to create relief. They can be used separately.',
  },
  {
    name: 'Detail maps',
    meaning: 'A small tiling texture layered on top for close-up fine detail.',
  },
  {
    name: 'Triplanar mapping',
    meaning:
      'Project textures along three axes and blend them by surface orientation. This can avoid UV seams but may introduce smearing.',
  },
  {
    name: 'Texture bombing / anti-tiling',
    meaning:
      'Vary the placement, rotation or selection of patches to break up repeats. Texture bombing is one anti-tiling technique.',
  },
  {
    name: 'Decals',
    meaning:
      'Add a local marking such as a crack, sign or footprint by projecting it or placing it on surface geometry.',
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
      'Change a damp surface’s colour and gloss, leave a wet band as waves recede and give pooled water a separate reflective surface.',
  },
  {
    name: 'Texel density',
    meaning:
      'Texture pixels per metre, kept consistent so nothing looks blurrier than its neighbours.',
  },
  {
    id: 'materials-scanned-photogrammetry-materials',
    name: 'Scanned materials / photogrammetry',
    meaning:
      'Use photographs to reconstruct shape or extract surface maps. Remove captured lighting when the material needs to work under new lights.',
  },
  {
    id: 'materials-material-layering-blending',
    aliases: ['materials-snow-dust-accumulation'],
    name: 'Material layering / accumulation masks',
    meaning:
      'Use masks to blend moss onto stone or collect snow and dust on exposed upward-facing surfaces.',
  },
];

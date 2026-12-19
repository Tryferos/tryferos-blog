import type { Term } from '@/types/vocabulary.types';

export const lightTerms: Term[] = [
  {
    name: 'Directional, point and spot lights',
    meaning:
      'Directional light uses parallel rays, point light spreads out and spotlights form cones.',
  },
  {
    name: 'Ambient, fill and rim light',
    meaning:
      'Ambient light sets a base, fill softens shadows and rim light outlines edges.',
  },
  {
    name: 'Baked lighting / lightmaps vs dynamic light',
    meaning:
      'Lightmaps store lighting in advance. Dynamic lights update during play.',
  },
  {
    id: 'light-pbr-physically-based-rendering',
    name: 'Physically based rendering (PBR)',
    meaning: 'Model how materials respond to light using physical rules.',
  },
  {
    name: 'Linear colour space',
    meaning:
      'Combine light in linear values before converting colours for display.',
  },
  {
    id: 'light-hdr-rendering',
    name: 'HDR rendering vs HDR display',
    meaning:
      'HDR rendering keeps a wide brightness range. HDR displays can show brighter highlights.',
  },
  {
    id: 'light-global-illumination-gi',
    aliases: ['light-multi-bounce-gi'],
    name: 'Global illumination (GI) / multi-bounce GI',
    meaning: 'Indirect light carries colour between surfaces.',
  },
  {
    name: 'Path tracing',
    meaning: 'Estimate light transport by sampling paths through a scene.',
  },
  {
    name: 'Ray tracing / hardware ray queries',
    meaning: 'Trace rays against scene geometry to find intersections.',
  },
  {
    name: 'Screen-space GI (SSGI)',
    meaning: 'Estimate bounce light from visible scene data.',
  },
  {
    id: 'light-light-probes-reflection-probes',
    name: 'Light probes',
    meaning: 'Sample nearby light to shade moving objects.',
    related: {
      section: 'game',
      id: 'reflections-reflection-probes-box-projection',
    },
  },
  {
    name: 'Image-based lighting (IBL)',
    meaning: 'Light a scene from a panoramic image.',
  },
  {
    name: 'Area lights',
    meaning:
      'A light with a visible surface creates soft shadows and broad highlights.',
  },
  {
    id: 'light-photometric-lights-ies-profiles',
    aliases: ['light-physically-based-sun-and-sky-intensity'],
    name: 'Photometric lights and IES profiles',
    meaning:
      'Set light intensity in real units and use IES files to match a fixture’s beam.',
  },
  {
    name: 'Emissive surfaces',
    meaning: 'A surface can look self-lit without illuminating its neighbours.',
  },
  {
    name: 'Caustics',
    meaning: 'Bright patterns of light focused by water or glass.',
  },
];

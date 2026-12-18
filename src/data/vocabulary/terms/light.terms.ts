import type { Term } from '@/types/vocabulary.types';

export const lightTerms: Term[] = [
  {
    name: 'Directional, point and spot lights',
    meaning:
      'A directional light sends parallel rays like sunlight. A point light radiates from one place. A spotlight confines the beam to a cone.',
  },
  {
    name: 'Ambient, fill and rim light',
    meaning:
      'Ambient light lifts the surroundings. Fill softens shadows. A rim light catches the silhouette from behind.',
  },
  {
    name: 'Baked lighting / lightmaps vs dynamic light',
    meaning:
      'Store precomputed illumination in textures for static scenery. Update dynamic lighting at runtime for moving objects or changing lights.',
  },
  {
    id: 'light-pbr-physically-based-rendering',
    name: 'Physically based rendering (PBR)',
    meaning:
      'Use physically motivated lighting and material rules to make a surface respond consistently as the light changes.',
  },
  {
    name: 'Linear colour space',
    meaning:
      'Combine light in linear values, then encode the result for the intended display or output format.',
  },
  {
    id: 'light-hdr-rendering',
    name: 'HDR rendering vs HDR display',
    meaning:
      'An internal high dynamic range buffer preserves bright highlights. Tone mapping can present that scene on either an SDR or HDR display.',
  },
  {
    id: 'light-global-illumination-gi',
    aliases: ['light-multi-bounce-gi'],
    name: 'Global illumination (GI) / multi-bounce GI',
    meaning:
      'Indirect light carries colour between surfaces. Additional bounces can brighten a corner beyond the first reflected patch.',
  },
  {
    name: 'Path tracing',
    meaning:
      'Estimate light transport by sampling paths through a scene. More samples usually reduce noise at a cost.',
  },
  {
    name: 'Ray tracing / hardware ray queries',
    meaning:
      'Trace rays against scene geometry to find intersections. Hardware ray queries can accelerate those tests on supported devices.',
  },
  {
    name: 'Screen-space GI (SSGI)',
    meaning:
      'Estimate bounce light from visible scene data. Move a bright object off screen to see where the approximation breaks down.',
  },
  {
    id: 'light-light-probes-reflection-probes',
    name: 'Light probes',
    meaning:
      'Sample indirect light at points in a scene so moving objects can pick up nearby illumination.',
    related: {
      section: 'game',
      id: 'reflections-reflection-probes-box-projection',
    },
  },
  {
    name: 'Image-based lighting (IBL)',
    meaning:
      'Light a scene from a panoramic image. Rotate the environment to move the highlights on a polished object.',
  },
  {
    name: 'Area lights',
    meaning:
      'An emitter with visible extent can create soft shadow edges and broad highlights. Support varies across renderers.',
  },
  {
    id: 'light-photometric-lights-ies-profiles',
    aliases: ['light-physically-based-sun-and-sky-intensity'],
    name: 'Photometric lights and IES profiles',
    meaning:
      'Use measured units for physically based sun and sky intensity. IES profiles describe how fixtures distribute light by angle.',
  },
  {
    name: 'Emissive surfaces',
    meaning:
      'A surface can look self-lit without illuminating its neighbours. Specify whether nearby walls should receive light and whether the source has a halo.',
  },
  {
    name: 'Caustics',
    meaning: 'Bright patterns of light focused by water or glass.',
  },
];

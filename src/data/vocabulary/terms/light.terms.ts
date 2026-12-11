import type { Term } from '@/types/vocabulary.types';

export const lightTerms: Term[] = [
  {
    name: 'PBR (physically based rendering)',
    meaning:
      'Shading based on real light physics so materials look right in any lighting.',
  },
  {
    name: 'Linear colour space',
    meaning:
      'Doing lighting maths on linear values, converting to sRGB only for display.',
  },
  {
    name: 'HDR rendering',
    meaning:
      'Computing light with values far brighter than the screen can show.',
  },
  {
    name: 'Global illumination (GI)',
    meaning: 'Light that bounces off surfaces to light other surfaces.',
  },
  {
    name: 'Multi-bounce GI',
    meaning:
      'Light that keeps bouncing several times, filling corners naturally.',
  },
  {
    name: 'Path tracing',
    meaning:
      'Tracing many random light paths per pixel for physically accurate images.',
  },
  {
    name: 'Ray tracing (hardware ray queries)',
    meaning:
      'Shooting rays against scene geometry using dedicated GPU hardware.',
  },
  {
    name: 'BVH / BLAS / TLAS',
    meaning:
      'Bounding-box trees that make ray tests fast, split into per-mesh and scene levels.',
  },
  {
    name: 'Radiance cache / irradiance cache',
    meaning:
      'Storing computed lighting at points so it can be reused instead of retraced.',
  },
  {
    name: 'DDGI (dynamic diffuse GI probes)',
    meaning:
      'A grid of probes updated with rays each frame to give moving diffuse bounce light.',
  },
  {
    name: 'Surfels',
    meaning: 'Small surface discs that cache lighting directly on geometry.',
  },
  {
    name: 'Voxel GI',
    meaning: 'Tracing light through a voxelized copy of the scene.',
  },
  {
    name: 'Screen-space GI (SSGI)',
    meaning: 'Approximating bounce light using only what’s already on screen.',
  },
  {
    name: 'ReSTIR (DI / GI)',
    meaning:
      'Reusing good light samples across neighbouring pixels and frames.',
  },
  {
    name: 'Importance sampling',
    meaning: 'Sending more samples where they contribute most to the result.',
  },
  {
    name: 'Next-event estimation',
    meaning:
      'Explicitly sampling a light at each bounce instead of hoping a ray hits it.',
  },
  {
    name: 'Russian roulette',
    meaning:
      'Randomly ending low-contribution paths and boosting the survivors to stay unbiased.',
  },
  {
    name: 'Light probes / reflection probes',
    meaning:
      'Points that capture surrounding light and reflections for nearby objects to use.',
  },
  {
    name: 'Image-based lighting (IBL)',
    meaning: 'Lighting a scene from a panoramic environment image.',
  },
  {
    name: 'Area lights',
    meaning:
      'Lights with real size, which give soft shadows and broad highlights.',
  },
  {
    name: 'Photometric lights / IES profiles',
    meaning:
      'Lights defined in real units with measured beam shapes from real fixtures.',
  },
  {
    name: 'Light clustering / tiled lighting',
    meaning:
      'Splitting the view into cells that each list only the lights touching them.',
  },
  {
    name: 'Emissive surfaces',
    meaning: 'Surfaces that glow and give off light themselves.',
  },
  {
    name: 'Caustics',
    meaning: 'Bright patterns of light focused by water or glass.',
  },
  {
    name: 'Physically based sun and sky intensity',
    meaning: 'Using real-world brightness values for sunlight and sky.',
  },
];

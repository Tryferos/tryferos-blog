import type { Term } from '@/types/vocabulary.types';

export const renderingTerms: Term[] = [
  {
    id: 'light-bvh-blas-tlas',
    name: 'BVH, BLAS and TLAS',
    meaning:
      'A BVH groups bounds for fast searches. BLAS covers geometry and TLAS groups instances.',
  },
  {
    id: 'light-radiance-cache-irradiance-cache',
    name: 'Radiance vs irradiance caches',
    meaning:
      'Radiance caches store directional light. Irradiance caches store light received.',
  },
  {
    id: 'light-ddgi-dynamic-diffuse-gi-probes',
    name: 'DDGI / dynamic diffuse global illumination',
    meaning:
      'Update probes as the scene changes to estimate diffuse bounce light.',
  },
  {
    id: 'light-surfels',
    name: 'Surfels',
    meaning: 'A surfel represents a small patch of surface.',
    related: { section: 'game', id: 'light-radiance-cache-irradiance-cache' },
  },
  {
    id: 'light-voxel-gi',
    name: 'Voxel GI',
    meaning: 'Estimate bounced light using a 3D grid of cells.',
  },
  {
    id: 'light-restir-di-gi',
    name: 'ReSTIR DI vs GI',
    meaning:
      'ReSTIR reuses samples for direct lighting in DI and indirect lighting in GI.',
  },
  {
    id: 'light-importance-sampling',
    name: 'Importance sampling',
    meaning:
      'Sample likely contributors more often and weight results by their probability.',
  },
  {
    id: 'light-next-event-estimation',
    name: 'Next-event estimation',
    meaning:
      'Sample a light directly at each bounce to estimate its contribution.',
  },
  {
    id: 'light-russian-roulette',
    name: 'Russian roulette path termination',
    meaning:
      'Randomly stop some paths and give the rest more weight to keep the estimate unbiased.',
  },
  {
    id: 'light-light-clustering-tiled-lighting',
    name: 'Tiled vs clustered lighting',
    meaning:
      'Tiled lighting groups lights by screen area. Clusters also split by depth.',
  },
  {
    id: 'shadows-virtual-shadow-maps',
    name: 'Virtual shadow maps',
    meaning:
      'Request and cache pages of a high-resolution shadow map as needed.',
  },
  {
    id: 'shadows-bent-normals',
    name: 'Bent normals',
    meaning:
      'The average open direction above a surface, used to guide ambient light.',
  },
  {
    id: 'shadows-capsule-shadows-characters',
    name: 'Capsule shadows (characters)',
    meaning:
      'Use simple capsules to cast soft shadows that follow a character’s pose.',
  },
  {
    id: 'atmosphere-participating-media',
    name: 'Participating media',
    meaning:
      'Smoke, mist and dust can absorb and scatter light as it travels through them.',
  },
  {
    id: 'camera-denoising-svgf-a-trous',
    name: 'Denoising / SVGF and à-trous filtering',
    meaning:
      'SVGF combines past frames with an à-trous filter to reduce noise while keeping edges.',
  },
];

import type { Term } from '@/types/vocabulary.types';

export const renderingTerms: Term[] = [
  {
    id: 'light-bvh-blas-tlas',
    name: 'BVH, BLAS and TLAS',
    meaning:
      'A bounding volume hierarchy speeds intersection tests. A bottom-level structure organises geometry and a top-level one arranges instances.',
  },
  {
    id: 'light-radiance-cache-irradiance-cache',
    name: 'Radiance vs irradiance caches',
    meaning:
      'Reuse computed lighting at sample points. Radiance retains direction. Irradiance integrates incoming light across directions at a surface.',
  },
  {
    id: 'light-ddgi-dynamic-diffuse-gi-probes',
    name: 'DDGI / dynamic diffuse global illumination',
    meaning:
      'Update a field of probes over time to approximate diffuse bounce light as the scene changes.',
  },
  {
    id: 'light-surfels',
    name: 'Surfels',
    meaning:
      'A surfel represents a small patch of surface. Renderers can store local lighting on these patches.',
    related: { section: 'game', id: 'light-radiance-cache-irradiance-cache' },
  },
  {
    id: 'light-voxel-gi',
    name: 'Voxel GI',
    meaning:
      'Estimate indirect light using a voxel representation of the scene instead of testing every triangle.',
  },
  {
    id: 'light-restir-di-gi',
    name: 'ReSTIR DI vs GI',
    meaning:
      'Reuse candidate samples across pixels and frames. DI selects direct lighting samples. GI extends reuse to indirect paths.',
  },
  {
    id: 'light-importance-sampling',
    name: 'Importance sampling',
    meaning:
      'Sample likely contributors more often and account for their selection probabilities when estimating the result.',
  },
  {
    id: 'light-next-event-estimation',
    name: 'Next-event estimation',
    meaning:
      'Explicitly sample a light from a point on a path to estimate direct lighting instead of relying only on a chance intersection.',
  },
  {
    id: 'light-russian-roulette',
    name: 'Russian roulette path termination',
    meaning:
      'Randomly end some light paths and reweight the survivors to avoid bias from ending paths early.',
  },
  {
    id: 'light-light-clustering-tiled-lighting',
    name: 'Tiled vs clustered lighting',
    meaning:
      'Tiled lighting lists lights per screen region. Clustered lighting can also divide the view by depth to narrow each list.',
  },
  {
    id: 'shadows-virtual-shadow-maps',
    name: 'Virtual shadow maps',
    meaning:
      'Request and cache pages of a high-resolution shadow map as needed. Moving geometry or lights can invalidate pages.',
  },
  {
    id: 'shadows-bent-normals',
    name: 'Bent normals',
    meaning:
      'Estimate the average unoccluded direction above a surface to guide ambient lighting.',
  },
  {
    id: 'shadows-capsule-shadows-characters',
    name: 'Capsule shadows (characters)',
    meaning:
      'Approximate characters with volume shapes to cast soft shadows that follow the pose.',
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
      'SVGF combines temporal accumulation with spatial filtering. An à-trous filter works at increasing sample spacings to smooth noise at several scales.',
  },
];

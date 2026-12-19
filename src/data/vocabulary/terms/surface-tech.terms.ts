import type { Term } from '@/types/vocabulary.types';

export const surfaceTechTerms: Term[] = [
  {
    id: 'materials-brdf',
    name: 'BRDF / bidirectional reflectance',
    meaning:
      'How much light from one direction reflects towards a given viewer.',
  },
  {
    id: 'materials-ggx-microfacet-model',
    name: 'GGX / microfacet distribution',
    meaning: 'GGX describes how tiny surface facets are oriented.',
  },
  {
    id: 'materials-multi-scatter-energy-compensation',
    name: 'Multi-scatter / energy compensation',
    meaning:
      'Restore light lost when a model ignores repeated bounces on a rough surface.',
  },
  {
    id: 'materials-parallax-occlusion-mapping-pom',
    name: 'Parallax occlusion mapping (POM)',
    meaning:
      'Step through a height map to give surface details apparent depth.',
  },
  {
    id: 'materials-virtual-texturing',
    name: 'Virtual texturing',
    meaning: 'Request and cache texture tiles as needed.',
  },
];

import type { Term } from '@/types/vocabulary.types';

export const surfaceTechTerms: Term[] = [
  {
    id: 'materials-brdf',
    name: 'BRDF / bidirectional reflectance',
    meaning:
      'A function describing how much incoming light from one direction reflects towards a given viewing direction.',
  },
  {
    id: 'materials-ggx-microfacet-model',
    name: 'GGX / microfacet distribution',
    meaning:
      'GGX describes how tiny surface facets are oriented. Their distribution shapes the spread of a reflected highlight.',
  },
  {
    id: 'materials-multi-scatter-energy-compensation',
    name: 'Multi-scatter / energy compensation',
    meaning:
      'Compensate for energy missed by single-scattering models when light reflects between tiny facets on a rough surface.',
  },
  {
    id: 'materials-parallax-occlusion-mapping-pom',
    name: 'Parallax occlusion mapping (POM)',
    meaning:
      'Step through a height map to give surface details apparent depth. At a grazing angle, the outer silhouette still reveals the underlying mesh.',
  },
  {
    id: 'materials-virtual-texturing',
    name: 'Virtual texturing',
    meaning:
      'Request and cache texture tiles as needed. A renderer may also fetch likely future pages before they enter view.',
  },
];

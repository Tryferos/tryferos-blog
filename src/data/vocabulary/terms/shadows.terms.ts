import type { Term } from '@/types/vocabulary.types';

export const shadowTerms: Term[] = [
  {
    name: 'Shadow maps',
    meaning: 'Rendering depth from the light’s view to test what’s in shadow.',
  },
  {
    name: 'Cascaded shadow maps',
    meaning:
      'Several shadow maps covering near-to-far ranges at decreasing detail.',
  },
  {
    name: 'Virtual shadow maps',
    meaning:
      'One huge sparse shadow map where only visible pages are rendered.',
  },
  {
    name: 'Ray-traced shadows',
    meaning:
      'Shadows found by casting rays toward lights, giving accurate contact and softness.',
  },
  {
    name: 'PCF / PCSS soft shadows',
    meaning:
      'Blurring shadow edges by sampling, wider the farther from the caster.',
  },
  {
    name: 'Contact shadows',
    meaning: 'Small, sharp shadows right where objects touch surfaces.',
  },
  {
    name: 'Shadow bias / acne / peter-panning',
    meaning:
      'Offsetting depth to avoid striped self-shadowing without detaching shadows from objects.',
  },
  {
    name: 'Ambient occlusion (SSAO / GTAO / RTAO)',
    meaning: 'Darkening creases and corners where ambient light can’t reach.',
  },
  {
    name: 'Specular occlusion',
    meaning:
      'Dimming reflections in crevices where the environment would be blocked.',
  },
  {
    name: 'Bent normals',
    meaning:
      'Normals pointing toward the most open direction, for better ambient lighting.',
  },
  {
    name: 'Capsule shadows (characters)',
    meaning:
      'Approximating a character with capsules to cast soft shadows cheaply.',
  },
];

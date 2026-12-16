import { showcaseExample } from '@/lib/showcase-example';
import type { Term } from '@/types/vocabulary.types';

export const shapeAndColourTerms: Term[] = [
  {
    name: 'Flat illustration',
    meaning:
      'Solid areas of colour define the shapes, with no shading or perspective to suggest depth.',
    example: showcaseExample('flat-illustration', [
      { slug: 'inbox-empty-state', label: 'Inbox empty state' },
      { slug: 'onboarding', label: 'Workspace setup' },
    ]),
  },
  {
    name: 'Duotone',
    meaning:
      'Two colours carry the whole illustration, one for the darker areas and one for the lighter ones.',
    example: showcaseExample('duotone', [
      { slug: 'customer-support', label: 'Customer support' },
      { slug: 'category-icons', label: 'Interest selection' },
    ]),
  },
  {
    name: 'Geometric',
    meaning:
      'Circles, triangles and other simple shapes fit together to form a picture.',
    example: showcaseExample('geometric', [
      { slug: 'learning-app-onboarding', label: 'Learning app onboarding' },
      { slug: 'success', label: 'Goal completion' },
    ]),
  },
  {
    name: 'Isometric flat',
    meaning:
      'A three-dimensional view on a 30° grid, with a solid colour on each visible face.',
    example: showcaseExample('isometric-flat', [
      { slug: 'analytics-product-hero', label: 'Analytics product hero' },
      { slug: 'feature', label: 'Collaborative editor' },
    ]),
  },
  {
    name: 'Corporate Memphis',
    meaning:
      'Playful figures with tiny heads, oversized limbs and bold colours, often seen on tech websites.',
    example: showcaseExample('corporate-memphis', [
      { slug: 'team-invitation', label: 'Team invitation' },
      { slug: 'onboarding', label: 'Workspace setup' },
    ]),
  },
  {
    name: 'Bauhaus / Swiss',
    meaning:
      'A grid guides the placement of simple shapes, primary colours and open space.',
    example: showcaseExample('bauhaus-swiss', [
      { slug: 'design-conference-website', label: 'Design conference website' },
      { slug: 'category-icons', label: 'Topic navigation' },
    ]),
  },
  {
    name: 'Gradient mesh',
    meaning:
      'Colours blend in several directions across a shape, creating soft pools of light and shade.',
    example: showcaseExample('gradient-mesh', [
      { slug: 'ai-assistant-landing-page', label: 'AI assistant landing page' },
      { slug: 'paywall', label: 'Subscription offer' },
    ]),
  },
];

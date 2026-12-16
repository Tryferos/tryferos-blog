import { showcaseExample } from '@/lib/showcase-example';
import type { Term } from '@/types/vocabulary.types';

export const lineArtTerms: Term[] = [
  {
    name: 'Isometric line art',
    meaning:
      'Parallel edges follow a 30° grid without shrinking into the distance. Use it to show how devices connect.',
    example: showcaseExample('isometric-line-art', [
      { slug: 'sync', label: 'Cloud sync setup' },
      { slug: 'servers', label: 'Hosting product page' },
    ]),
  },
  {
    name: 'Patent drawing',
    meaning:
      'Numbered callouts identify parts of a product. Dashed lines reveal components hidden inside the casing.',
    example: showcaseExample('patent-drawing', [
      { slug: 'earbuds', label: 'Earbud setup guide' },
      { slug: 'watch', label: 'Watch documentation' },
    ]),
  },
  {
    name: 'Blueprint / schematic',
    meaning:
      'Dimensions, symbols and a scale explain how a space or system fits together, as in a property listing.',
    example: showcaseExample('blueprint-schematic', [
      { slug: 'floor-plan', label: 'Property listing' },
      { slug: 'docs-diagram', label: 'Sync architecture' },
    ]),
  },
  {
    name: 'Codex sketch',
    meaning:
      'Compass arcs, hatching and handwritten notes give an invention the feel of a sketchbook study.',
    example: showcaseExample('codex-sketch', [
      { slug: 'flight', label: 'Interactive history lesson' },
      { slug: 'hero', label: 'Product launch page' },
    ]),
  },
  {
    name: 'Monoline',
    meaning:
      'Every stroke has the same width, from the outline of a notification bell to the marks that show it ringing.',
    example: showcaseExample('monoline', [
      { slug: 'notifications', label: 'Notification permission' },
      { slug: 'not-found', label: 'Missing page' },
    ]),
  },
  {
    name: 'Axonometric / oblique projection',
    meaning:
      'Parallel lines show depth without a vanishing point. In an oblique view, the front stays flat and readable.',
    example: showcaseExample('axonometric-projection', [
      { slug: 'reports', label: 'Dashboard onboarding' },
      { slug: 'maps', label: 'Map layer controls' },
    ]),
  },
  {
    name: 'Exploded view',
    meaning:
      'Parts separate along a shared axis so a repair guide can show their order and alignment.',
    example: showcaseExample('exploded-view', [
      { slug: 'phone', label: 'Phone repair guide' },
      { slug: 'lens', label: 'Product specifications' },
    ]),
  },
  {
    name: 'Cutaway / cross-section',
    meaning:
      'A section of the outside is removed to reveal the layers inside a product or object.',
    example: showcaseExample('cutaway', [
      { slug: 'bottle', label: 'Product feature page' },
      { slug: 'earth', label: 'Science lesson' },
    ]),
  },
  {
    name: 'Wireframe',
    meaning:
      'A mesh of edges reveals the shape of a 3D model before lighting and textures are applied.',
    example: showcaseExample('wireframe', [
      { slug: 'model', label: '3D model preview' },
      { slug: 'terrain', label: 'Terrain editor' },
    ]),
  },
  {
    name: 'Contour drawing',
    meaning:
      'A line follows the edges and features of a subject, often in one continuous stroke. Shading is minimal.',
    example: showcaseExample('contour-drawing', [
      { slug: 'profile', label: 'Profile setup' },
      { slug: 'leaf', label: 'Plant care onboarding' },
    ]),
  },
  {
    name: 'Stippling',
    meaning:
      'Clusters of dots form shadows. Wider spacing lets more light through, giving a rounded object depth.',
    example: showcaseExample('stippling', [
      { slug: 'sleep', label: 'Sleep tracker onboarding' },
      { slug: 'fruit', label: 'Recipe collection' },
    ]),
  },
  {
    name: 'Hatching / cross-hatching',
    meaning:
      'Parallel strokes build up shadows. A second set crossing the first makes the darkest areas denser.',
    example: showcaseExample('hatching', [
      { slug: 'coffee', label: 'Café loyalty reward' },
      { slug: 'trails', label: 'Hiking guide' },
    ]),
  },
  {
    name: 'Engraving / etching',
    meaning:
      'Fine, closely spaced lines and ornamental borders give a financial illustration the look of a printed banknote.',
    example: showcaseExample('engraving', [
      { slug: 'bank', label: 'Bank account linking' },
      { slug: 'coin', label: 'Rewards programme' },
    ]),
  },
  {
    name: 'Spot illustration',
    meaning:
      'A small, focused drawing reinforces one message, such as a successful email verification.',
    example: showcaseExample('spot-illustration', [
      { slug: 'verified', label: 'Email verification success' },
      { slug: 'invite', label: 'Invitation confirmation' },
    ]),
  },
];

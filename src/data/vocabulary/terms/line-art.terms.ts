import { showcaseExample } from '@/lib/showcase-example';
import type { Term } from '@/types/vocabulary.types';

export const lineArtTerms: Term[] = [
  {
    name: 'Isometric line art',
    meaning:
      'Thin, even-weight lines on a 30° grid with no perspective, dashed where edges hide.',
    example: showcaseExample('isometric-line-art'),
  },
  {
    name: 'Patent drawing',
    meaning:
      'A precise plate with numbered callouts, dashed hidden parts and a “Fig. 1” caption.',
    example: showcaseExample('patent-drawing'),
  },
  {
    name: 'Blueprint / schematic',
    meaning:
      'Drafting language: dimension lines, dash-dot centre lines, section views and a title block.',
    example: showcaseExample('blueprint-schematic'),
  },
  {
    name: 'Codex sketch',
    meaning:
      'A Renaissance notebook page: compass construction lines, gears, hatching and margin notes.',
    example: showcaseExample('codex-sketch'),
  },
  {
    name: 'Monoline',
    meaning: 'One stroke weight everywhere.',
    example: showcaseExample('monoline'),
  },
  {
    name: 'Axonometric / oblique projection',
    meaning: 'Tilted 3D views that aren’t isometric.',
    example: showcaseExample('axonometric-projection'),
  },
  {
    name: 'Exploded view',
    meaning: 'Parts pulled apart along an axis.',
    example: showcaseExample('exploded-view'),
  },
  {
    name: 'Cutaway / cross-section',
    meaning: 'A slice showing the inside.',
    example: showcaseExample('cutaway'),
  },
  {
    name: 'Wireframe',
    meaning: 'Edges only, like a 3D mesh.',
    example: showcaseExample('wireframe'),
  },
  {
    name: 'Contour drawing',
    meaning: 'One continuous outline.',
    example: showcaseExample('contour-drawing'),
  },
  {
    name: 'Stippling',
    meaning: 'Shading made from dots.',
    example: showcaseExample('stippling'),
  },
  {
    name: 'Hatching / cross-hatching',
    meaning: 'Shading made from crossed lines.',
    example: showcaseExample('hatching'),
  },
  {
    name: 'Engraving / etching',
    meaning: 'Dense line shading, like old banknotes.',
    example: showcaseExample('engraving'),
  },
  {
    name: 'Spot illustration',
    meaning: 'A small drawing that supports one message.',
    example: showcaseExample('spot-illustration'),
  },
];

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
];

import { showcaseHref } from '@/data/vocabulary.config';
import type { ThemedImage, Term } from '@/types/vocabulary.types';

function drawing(name: string): ThemedImage {
  return {
    light: `${showcaseHref}/${name}-light.jpg`,
    dark: `${showcaseHref}/${name}-dark.jpg`,
  };
}

function drawings(name: string): ThemedImage[] {
  return [drawing(`${name}-drawing-1`), drawing(`${name}-drawing-2`)];
}

export const lineArtTerms: Term[] = [
  {
    name: 'Isometric line art',
    meaning:
      'Thin, even-weight lines on a 30° grid with no perspective, dashed where edges hide.',
    example: {
      images: drawings('isometric-line-art'),
    },
  },
  {
    name: 'Patent drawing',
    meaning:
      'A precise plate with numbered callouts, dashed hidden parts and a “Fig. 1” caption.',
    example: {
      images: drawings('patent-drawing'),
    },
  },
  {
    name: 'Blueprint / schematic',
    meaning:
      'Drafting language: dimension lines, dash-dot centre lines, section views and a title block.',
    example: {
      images: drawings('blueprint-schematic'),
    },
  },
  {
    name: 'Codex sketch',
    meaning:
      'A Renaissance notebook page: compass construction lines, gears, hatching and margin notes.',
    example: {
      images: drawings('codex-sketch'),
    },
  },
];

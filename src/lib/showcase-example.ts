import { showcaseHref } from '@/data/vocabulary.config';
import type { TermExample } from '@/types/vocabulary.types';

export function showcaseExample(
  style: string,
  useCases: { slug: string; label: string }[],
): TermExample {
  return {
    shots: useCases.map(({ slug, label }) => ({
      label,
      image: {
        light: `${showcaseHref}/${style}-${slug}-light.jpg`,
        dark: `${showcaseHref}/${style}-${slug}-dark.jpg`,
      },
    })),
  };
}

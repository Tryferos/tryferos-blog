import { showcaseHref } from '@/data/vocabulary.config';
import { illustrationUseCases } from '@/data/vocabulary/illustration.use-cases';
import type { TermExample } from '@/types/vocabulary.types';

export function showcaseExample(
  style: string,
  useCases = illustrationUseCases,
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

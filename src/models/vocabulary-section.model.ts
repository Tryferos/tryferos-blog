import { platesHref, vocabularyHref } from '@/data/vocabulary.config';
import type { VocabularySection } from '@/types/vocabulary.types';

export function href(section: VocabularySection) {
  return `${vocabularyHref}/${section.slug}`;
}

export function platesSpriteHref(section: VocabularySection) {
  return `${platesHref}/${section.slug}.svg`;
}

export function illustrationTransitionName(section: VocabularySection) {
  return `vocabulary-${section.slug}-illustration`;
}

export function find(sections: readonly VocabularySection[], slug: string) {
  return sections.find(section => section.slug === slug);
}

export function params(sections: readonly VocabularySection[]) {
  return sections.map(section => ({ section: section.slug }));
}

import type { vocabularySections } from '@/data/vocabulary/vocabulary.sections';

export type VocabularySection = (typeof vocabularySections)[number];

export type VocabularySectionSlug = VocabularySection['slug'];

export type Term = {
  name: string;
  meaning: string;
  prompt: string;
};

export type TermGroup = {
  slug: string;
  title: string;
  description: string;
  terms: Term[];
};

export type TermLink = {
  href: string;
  plateId: string;
  name: string;
  meaning: string;
  prompt: string;
};

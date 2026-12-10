import type { vocabularySections } from '@/data/vocabulary.sections';

export type VocabularySection = (typeof vocabularySections)[number];

export type VocabularySectionSlug = VocabularySection['slug'];

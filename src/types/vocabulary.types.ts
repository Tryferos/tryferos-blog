import type { Icon } from '@tabler/icons-react';

import type { vocabularySections } from '@/data/vocabulary/vocabulary.sections';

export type VocabularySection = (typeof vocabularySections)[number];

export type VocabularySectionSlug = VocabularySection['slug'];

export type ThemedImage = { light: string; dark: string };

export type BeforeAfter = {
  prompt: string;
  caption: string;
  before: ThemedImage;
  after: ThemedImage;
};

export type Term = {
  name: string;
  meaning: string;
  beforeAfter?: BeforeAfter;
};

export type TermMatch = { group: TermGroup; term: Term };

export type TermGroup = {
  slug: string;
  title: string;
  description: string;
  Icon: Icon;
  terms: Term[];
};

export type TermLink = {
  href: string;
  plateHref: string;
  name: string;
  meaning: string;
};

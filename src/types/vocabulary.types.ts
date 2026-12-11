import type { Icon } from '@tabler/icons-react';

import type { vocabularySections } from '@/data/vocabulary/vocabulary.sections';

export type VocabularySection = (typeof vocabularySections)[number];

export type VocabularySectionSlug = VocabularySection['slug'];

export type Term = {
  name: string;
  meaning: string;
};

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

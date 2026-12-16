import type { Metadata } from 'next';

import { vocabularyDescription } from '@/data/vocabulary.config';
import { VocabularyScreen } from '@/features/vocabulary';

export const metadata: Metadata = {
  title: 'AI Vocabulary',
  description: vocabularyDescription,
};

export default function VocabularyPage() {
  return <VocabularyScreen />;
}

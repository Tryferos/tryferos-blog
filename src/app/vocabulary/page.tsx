import type { Metadata } from 'next';

import { VocabularyScreen } from '@/features/vocabulary';

export const metadata: Metadata = {
  title: 'AI Vocabulary',
  description:
    'The words that get you a precise result out of an AI model, one field at a time.',
};

export default function VocabularyPage() {
  return <VocabularyScreen />;
}

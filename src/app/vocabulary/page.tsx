import type { Metadata } from 'next';

import { VocabularyScreen } from '@/features/vocabulary';

export const metadata: Metadata = {
  title: 'AI Vocabulary',
  description:
    'Design terms that get you a precise UI out of an AI model, each with a printed plate and a prompt line.',
};

export default function VocabularyPage() {
  return <VocabularyScreen />;
}

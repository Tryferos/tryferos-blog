import type { Metadata } from 'next';

import { VocabularyScreen } from '@/features/vocabulary';

export const metadata: Metadata = {
  title: 'Technical-Agentic Vocabulary',
  description: 'Knowing what to ask, guides the agent to what you imagine',
};

export default function VocabularyPage() {
  return <VocabularyScreen />;
}

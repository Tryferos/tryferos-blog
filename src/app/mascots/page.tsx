import type { Metadata } from 'next';

import { MascotsScreen } from '@/features/mascots';

export const metadata: Metadata = {
  title: 'Mascots',
  description: 'Poke them, throw them or leave them alone until they nap.',
  robots: { index: false },
};

export default function MascotsPage() {
  return <MascotsScreen />;
}

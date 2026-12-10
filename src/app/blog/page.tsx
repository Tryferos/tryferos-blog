import type { Metadata } from 'next';

import { HomeScreen } from '@/features/home';

export const metadata: Metadata = { title: 'The perfect TS codebase' };

export default function BlogPage() {
  return <HomeScreen />;
}

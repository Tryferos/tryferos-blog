import type { Metadata } from 'next';

import { BlogScreen } from '@/features/blog';

export const metadata: Metadata = { title: 'The perfect TS codebase' };

export default function BlogPage() {
  return <BlogScreen />;
}

import type { Metadata } from 'next';

import { blogDescription } from '@/data/blog.config';
import { BlogLayout } from '@/features/blog-layout';

export const metadata: Metadata = { description: blogDescription };

export default function Layout({ children }: LayoutProps<'/blog'>) {
  return <BlogLayout>{children}</BlogLayout>;
}

import { BlogLayout } from '@/features/blog-layout';

export default function BlogLayout({ children }: LayoutProps<'/blog'>) {
  return <BlogLayout>{children}</BlogLayout>;
}

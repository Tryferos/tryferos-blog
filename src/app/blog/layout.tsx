import { SiteLayout } from '@/features/site-layout';

export default function BlogLayout({ children }: LayoutProps<'/blog'>) {
  return <SiteLayout>{children}</SiteLayout>;
}

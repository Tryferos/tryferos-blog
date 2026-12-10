import { SiteHeader } from '@/components/site-header/SiteHeader.shared';

import { BlogBackLink } from './components/BlogBackLink';

export function BlogLayoutHeader() {
  return <SiteHeader backLink={<BlogBackLink />} />;
}

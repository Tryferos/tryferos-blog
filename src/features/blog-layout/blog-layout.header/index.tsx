import { ArticleSearch } from '@/components/site-header/ArticleSearch';
import { SiteHeader } from '@/components/site-header/SiteHeader.shared';
import { topics } from '@/data/topics/content.topics';
import * as topicModel from '@/models/topic.model';

import { BlogBackLink } from './components/BlogBackLink';

export function BlogLayoutHeader() {
  return (
    <SiteHeader
      backLink={<BlogBackLink />}
      search={<ArticleSearch groups={topics.map(topicModel.searchGroup)} />}
    />
  );
}

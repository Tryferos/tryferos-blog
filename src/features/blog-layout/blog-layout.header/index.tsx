import { ArticleSearch } from '@/components/site-header/ArticleSearch';
import { SiteHeader } from '@/components/site-header/SiteHeader.shared';
import { blogHref } from '@/data/blog.config';
import { topics } from '@/data/topics/content.topics';
import * as topicModel from '@/models/topic.model';

export function BlogLayoutHeader() {
  return (
    <SiteHeader
      homeHref={blogHref}
      search={<ArticleSearch groups={topics.map(topicModel.searchGroup)} />}
    />
  );
}

import { SiteFooter } from '@/components/site-footer/SiteFooter.shared';
import { blogDescription, blogHref, blogSection } from '@/data/blog.config';
import { topics } from '@/data/topics/content.topics';
import * as topicModel from '@/models/topic.model';
import type { FooterNavGroup } from '@/types/site-footer.types';

const seriesNavGroup: FooterNavGroup = {
  title: 'Series',
  links: [
    ...topics.map(topic => ({
      href: topicModel.sectionHref(topic),
      label: topic.title,
    })),
    { href: blogHref, label: 'All articles' },
  ],
};

export function BlogLayoutFooter() {
  return (
    <SiteFooter
      homeHref={blogHref}
      section={blogSection}
      description={blogDescription}
      navGroups={[seriesNavGroup]}
    />
  );
}

import Link from 'next/link';

import { blogHref } from '@/data/site.config';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import * as topicModel from '@/models/topic.model';
import type { Topic } from '@/types/content.types';

type Props = { topic: Topic };

export function ArticleBreadcrumb({ topic }: Props) {
  return (
    <Breadcrumb>
      <Breadcrumb.List>
        <Breadcrumb.Item>
          <Breadcrumb.Link render={<Link href={blogHref} />}>
            Articles
          </Breadcrumb.Link>
        </Breadcrumb.Item>
        <Breadcrumb.Separator />
        <Breadcrumb.Item>
          <Breadcrumb.Link
            render={<Link href={topicModel.sectionHref(topic)} />}
            variant="accent"
          >
            {topic.title}
          </Breadcrumb.Link>
        </Breadcrumb.Item>
      </Breadcrumb.List>
    </Breadcrumb>
  );
}

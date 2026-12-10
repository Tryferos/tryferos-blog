import Link from 'next/link';

import { ArticleSearch } from './components/ArticleSearch';
import { ThemeToggle } from '@/components/shared/ThemeToggle';
import { BrandMark } from '../components/BrandMark.shared';
import { Row } from '@/components/shared/Row';
import { Separator } from '@/components/ui/Separator';
import { topics } from '@/data/topics/content.topics';
import { blogHref } from '@/data/blog.config';
import { siteHandle } from '@/data/site.config';
import * as topicModel from '@/models/topic.model';

export function BlogLayoutHeader() {
  return (
    <header className="bg-background">
      <div className="mx-auto w-full max-w-page px-6">
        <Row gap="lg" className="h-18 items-center">
          <Row
            render={<Link href={blogHref} />}
            gap="sm"
            className="shrink-0 items-center"
          >
            <BrandMark />
            <span className="font-header text-lg font-semibold tracking-tight">
              {siteHandle}
            </span>
          </Row>
          <ArticleSearch groups={topics.map(topicModel.searchGroup)} />
          <ThemeToggle />
        </Row>
      </div>
      <Separator />
    </header>
  );
}

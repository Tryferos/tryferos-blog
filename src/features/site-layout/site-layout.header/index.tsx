import Link from 'next/link';

import { ArticleSearch } from './components/ArticleSearch';
import { ThemeToggle } from './components/ThemeToggle';
import { BrandMark } from '../components/BrandMark.shared';
import { Row } from '@/components/shared/Row';
import { topics } from '@/data/topics/content.topics';
import { siteHandle } from '@/data/site.config';
import * as topicModel from '@/models/topic.model';

export function SiteLayoutHeader() {
  return (
    <header className="border-b bg-background">
      <Row
        asChild

        gap="lg"
        className="items-center mx-auto h-18 w-full max-w-page"
      >
        <div className="px-6">
          <Row asChild gap="sm" className="shrink-0 items-center">
            <Link href="/">
              <BrandMark />
              <span className="font-header text-lg font-semibold tracking-tight">
                {siteHandle}
              </span>
            </Link>
          </Row>
          <ArticleSearch groups={topics.map(topicModel.searchGroup)} />
          <ThemeToggle />
        </div>
      </Row>
    </header>
  );
}

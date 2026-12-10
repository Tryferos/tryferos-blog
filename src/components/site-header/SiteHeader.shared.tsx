import type { ReactNode } from 'react';

import { Row } from '@/components/shared/Row';
import { ThemeToggle } from '@/components/shared/ThemeToggle';
import { Separator } from '@/components/ui/Separator';
import { topics } from '@/data/topics/content.topics';
import * as topicModel from '@/models/topic.model';

import { ArticleSearch } from './ArticleSearch';

type Props = { backLink: ReactNode };

export function SiteHeader({ backLink }: Props) {
  return (
    <header className="bg-background">
      <div className="mx-auto w-full max-w-page px-6">
        <Row gap="lg" className="h-18 items-center">
          {backLink}
          <ArticleSearch groups={topics.map(topicModel.searchGroup)} />
          <ThemeToggle />
        </Row>
      </div>
      <Separator />
    </header>
  );
}

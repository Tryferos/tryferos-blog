import { IconCalendar } from '@tabler/icons-react';

import { InstallManuallyButton } from './InstallManuallyButton';
import { PromptPopover } from './PromptPopover';
import { ShareButton } from './ShareButton';
import { ArticleLayout } from '../../article.layout';
import { PublishedDate } from '@/components/shared/PublishedDate';
import { Row } from '@/components/shared/Row';
import { Separator } from '@/components/ui/Separator';
import type { PublishedArticle, Topic } from '@/types/content.types';

type Props = { topic: Topic; article: PublishedArticle };

export function ArticleHeader({ topic, article }: Props) {
  return (
    <ArticleLayout
      topic={topic}
      article={article}
      action={<ShareButton title={article.title} />}
    >
      <Row wrap gap="xl" className="items-center">
        <Row wrap gap="sm">
          <PromptPopover prompts={article.prompts} />
          {article.manualInstallSectionId !== undefined && (
            <InstallManuallyButton sectionId={article.manualInstallSectionId} />
          )}
        </Row>
        <Row gap="lg" className="h-7 items-center">
          <Separator
            orientation="vertical"
            variant="strong"
            className="hidden md:block"
          />
          <div className="relative isolate">
            <Row gap="sm" className="items-center">
              <IconCalendar className="size-4 text-foreground" />
              <PublishedDate
                date={article.publishedAt}
                className="text-sm text-foreground"
              />
            </Row>
          </div>
        </Row>
      </Row>
    </ArticleLayout>
  );
}

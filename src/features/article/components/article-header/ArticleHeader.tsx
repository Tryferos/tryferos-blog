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
      <Row wrap gap="md" className="items-center justify-between">
        <Row wrap gap="sm">
          <PromptPopover prompts={article.prompts} />
          {article.manualInstallSectionId !== undefined && (
            <InstallManuallyButton sectionId={article.manualInstallSectionId} />
          )}
        </Row>
        <Row gap="lg" className="h-8 items-center">
          <Separator
            orientation="vertical"
            variant="strong"
            className="hidden md:block"
          />
          <div className="relative isolate">
            <div
              aria-hidden
              className="absolute -inset-x-8 -inset-y-4 -z-10 rotate-3 bg-hero-paper/15 mask-radial-from-20% backdrop-blur-xs"
            />
            <div
              aria-hidden
              className="absolute -top-6 -right-12 -bottom-2 -left-4 -z-10 -rotate-6 bg-hero-paper/10 mask-radial-from-10% backdrop-blur-xs"
            />
            <Row gap="sm" className="items-center">
              <IconCalendar className="size-5 text-foreground" />
              <PublishedDate
                date={article.publishedAt}
                className="text-base text-foreground"
              />
            </Row>
          </div>
        </Row>
      </Row>
    </ArticleLayout>
  );
}

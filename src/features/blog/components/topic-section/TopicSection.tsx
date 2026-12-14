import { ArticleListItem } from './ArticleListItem';
import { Grid } from '@/components/shared/Grid';
import { Reveal } from '@/components/shared/Reveal';
import { Row } from '@/components/shared/Row';
import { Spacer } from '@/components/shared/Spacer';
import { Separator } from '@/components/ui/Separator';
import * as topicModel from '@/models/topic.model';
import type { Topic } from '@/types/content.types';

type Props = { topic: Topic; position: number };

export function TopicSection({ topic, position }: Props) {
  const titleId = `${topic.slug}-title`;
  return (
    <Reveal
      part="section"
      position={position}
      render={<section />}
      id={topic.slug}
      aria-labelledby={titleId}
      className="scroll-mt-16"
    >
      <Row gap="md" className="items-center">
        <h2 id={titleId} className="shrink-0 text-2xl font-semibold">
          {topic.title}
        </h2>
        <Separator className="flex-1" />
        <span className="shrink-0 text-sm text-muted-foreground">
          {topic.articles.length} articles
        </span>
      </Row>
      <Spacer size="lg" />
      <Grid render={<ol />} gap="xl" className="sm:grid-cols-2 lg:grid-cols-3">
        {topicModel.articlesByReleaseStatus(topic).map(article => (
          <ArticleListItem key={article.slug} topic={topic} article={article} />
        ))}
      </Grid>
    </Reveal>
  );
}

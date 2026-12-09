import { IconArrowLeft } from '@tabler/icons-react';
import * as m from 'motion/react-m';
import { LazyMotion, domAnimation } from 'motion/react';

import { ArticleLayout } from '../article.layout';
import { Badge } from '@/components/ui/Badge';
import { Link } from '@/components/shared/Link';
import { PageMain } from '@/components/shared/PageMain';
import { Row } from '@/components/shared/Row';
import {
  firstSectionDelaySeconds,
  headerReveal,
  sectionReveal,
} from '@/data/motion.tokens';
import * as topicModel from '@/models/topic.model';
import type { Topic, UpcomingArticle } from '@/types/content.types';

type Props = { topic: Topic; article: UpcomingArticle };

export function ComingSoon({ topic, article }: Props) {
  return (
    <LazyMotion features={domAnimation}>
      <PageMain>
        <m.div {...headerReveal}>
          <ArticleLayout topic={topic} article={article}>
            <Row wrap gap="md" className="items-center">
              <Link
                href={topicModel.sectionHref(topic)}
                variant="outline"
                size="pill"
              >
                <IconArrowLeft data-icon="inline-start" />
                Back to all articles
              </Link>
              <Badge variant="secondary">Coming soon</Badge>
            </Row>
          </ArticleLayout>
        </m.div>
        <m.p
          {...sectionReveal}
          transition={{ delay: firstSectionDelaySeconds }}
          className="mt-8 text-body text-prose"
        >
          This article is still being written. Check back soon, or read one that
          is already out.
        </m.p>
      </PageMain>
    </LazyMotion>
  );
}

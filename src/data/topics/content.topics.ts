import { featureFlags } from '@/data/feature.flags';
import * as articleModel from '@/models/article.model';
import { understandBetter } from '@/data/topics/understand-better.topic';
import { followExistingPatterns } from '@/data/topics/follow-existing-patterns.topic';
import { spendFewerTokens } from '@/data/topics/spend-fewer-tokens.topic';
import { findFaster } from '@/data/topics/find-faster.topic';
import { improveExistingPatterns } from '@/data/topics/improve-existing-patterns.topic';
import type { Topic } from '@/types/content.types';

const allTopics: Topic[] = [
  understandBetter,
  followExistingPatterns,
  spendFewerTokens,
  findFaster,
  improveExistingPatterns,
];

export const topics = featureFlags.upcomingArticles
  ? allTopics
  : allTopics
      .map(topic => ({
        ...topic,
        articles: topic.articles.filter(articleModel.isPublished),
      }))
      .filter(topic => topic.articles.length > 0);

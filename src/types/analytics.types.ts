import type { analyticsEvents } from '@/data/analytics.events';

type AnalyticsEvents = typeof analyticsEvents;

export type AnalyticsEventProperties = {
  [analyticsEvents.articleHeartFilled]: { article_slug: string };
};

export type AnalyticsEvent = AnalyticsEvents[keyof AnalyticsEvents];

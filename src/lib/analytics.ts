import { posthog } from 'posthog-js';

import { analyticsConfig } from '@/data/analytics.config';
import { environment } from '@/data/environment';
import type {
  AnalyticsEvent,
  AnalyticsEventProperties,
} from '@/types/analytics.types';

export function startAnalytics() {
  const { posthogToken } = environment;
  const isTokenMissing = posthogToken === undefined || posthogToken === '';
  if (isTokenMissing) return;
  posthog.init(posthogToken, {
    api_host: analyticsConfig.proxyPath,
    ui_host: analyticsConfig.uiHost,
    defaults: analyticsConfig.defaults,
    capture_exceptions: true,
  });
}

export function track<Event extends AnalyticsEvent>(
  event: Event,
  properties: AnalyticsEventProperties[Event],
) {
  posthog.capture(event, properties);
}

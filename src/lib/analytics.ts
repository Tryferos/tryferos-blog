import { posthog } from 'posthog-js';

import { analyticsConfig } from '@/data/analytics.config';
import { environment } from '@/data/environment';
import type {
  AnalyticsEvent,
  AnalyticsEventProperties,
} from '@/types/analytics.types';

let isStarted = false;

export function startAnalytics() {
  const { posthogToken, isDevelopment } = environment;
  const isTokenMissing = posthogToken === undefined || posthogToken === '';
  if (isTokenMissing || isDevelopment) return;
  posthog.init(posthogToken, {
    api_host: analyticsConfig.proxyPath,
    ui_host: analyticsConfig.uiHost,
    defaults: analyticsConfig.defaults,
    cookieless_mode: 'always',
    autocapture: true,
    capture_pageleave: true,
    capture_heatmaps: true,
    disable_session_recording: true,
    capture_exceptions: true,
  });
  isStarted = true;
}

export function track<Event extends AnalyticsEvent>(
  event: Event,
  properties: AnalyticsEventProperties[Event],
) {
  if (!isStarted) return;
  posthog.capture(event, properties);
}

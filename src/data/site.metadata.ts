import type { Metadata } from 'next';

import { siteName } from '@/data/site.config';

export const siteOpenGraph = {
  type: 'website',
  siteName,
  locale: 'en_US',
} satisfies Metadata['openGraph'];

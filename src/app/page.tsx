import type { Metadata } from 'next';

import { ownerName } from '@/data/site.config';
import { PortfolioScreen } from '@/features/portfolio';

export const metadata: Metadata = { title: { absolute: ownerName } };

export default function Home() {
  return <PortfolioScreen />;
}

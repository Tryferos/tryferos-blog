import type { Metadata } from 'next';

import { ownerName, ownerRole } from '@/data/site.config';
import { PortfolioScreen } from '@/features/portfolio';

export const metadata: Metadata = {
  title: { absolute: ownerName },
  description: `${ownerName}, ${ownerRole}.`,
};

export default function Home() {
  return <PortfolioScreen />;
}

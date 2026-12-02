'use client';

import { ConvexProvider, ConvexReactClient } from 'convex/react';
import type { ReactNode } from 'react';
import { environment } from '@/data/environment';

const convex = new ConvexReactClient(environment.convexUrl);

type Props = { children: ReactNode };

export function ConvexClientProvider({ children }: Props) {
  return <ConvexProvider client={convex}>{children}</ConvexProvider>;
}

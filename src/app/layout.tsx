import type { Metadata } from 'next';
import { AppPreferences } from '@/components/shared/AppPreferences';
import { Column } from '@/components/shared/Column';
import { ConvexClientProvider } from '@/components/shared/ConvexClientProvider';
import { Toaster } from '@/components/ui/Toaster';
import {
  ownerName,
  ownerRole,
  ownerXHandle,
  siteName,
} from '@/data/site.config';
import { fontVariables } from '@/data/site.fonts';
import { siteOpenGraph } from '@/data/site.metadata';
import { cn } from 'cn';

import './globals.css';

export const metadata: Metadata = {
  title: {
    default: siteName,
    template: `%s · ${siteName}`,
  },
  description: `${ownerName}, ${ownerRole}.`,
  openGraph: siteOpenGraph,
  twitter: {
    card: 'summary_large_image',
    site: ownerXHandle,
    creator: ownerXHandle,
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        fontVariables.poppins,
        fontVariables.wotfard,
        fontVariables.geistMono,
        'h-full antialiased',
      )}
    >
      <Column render={<body id="top" />} className="min-h-full overflow-x-clip">
        <ConvexClientProvider>
          <AppPreferences>
            {children}
            <Toaster />
          </AppPreferences>
        </ConvexClientProvider>
      </Column>
    </html>
  );
}

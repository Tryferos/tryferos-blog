import type { Metadata } from 'next';
import { AppPreferences } from '@/components/shared/AppPreferences';
import { Column } from '@/components/shared/Column';
import { ConvexClientProvider } from '@/components/shared/ConvexClientProvider';
import { Toaster } from '@/components/ui/Toaster';
import { siteDescription, siteName } from '@/data/site.config';
import { fontVariables } from '@/data/site.fonts';
import { SiteLayout } from '@/features/site-layout';
import { cn } from '@/lib/utils';

import './globals.css';

export const metadata: Metadata = {
  title: {
    default: siteName,
    template: `%s · ${siteName}`,
  },
  description: siteDescription,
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
      <Column asChild className="min-h-full">
        <body id="top">
          <ConvexClientProvider>
            <AppPreferences>
              <SiteLayout>{children}</SiteLayout>
              <Toaster />
            </AppPreferences>
          </ConvexClientProvider>
        </body>
      </Column>
    </html>
  );
}

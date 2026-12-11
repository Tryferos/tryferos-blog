import type { ReactNode } from 'react';

import { Row } from '@/components/shared/Row';
import { ThemeToggle } from '@/components/shared/ThemeToggle';
import { Separator } from '@/components/ui/Separator';

import { SiteLogo } from './SiteLogo';

type Props = { homeHref: string; search: ReactNode };

export function SiteHeader({ homeHref, search }: Props) {
  return (
    <header className="bg-background">
      <div className="mx-auto w-full max-w-page px-6">
        <Row gap="lg" className="h-18 items-center">
          <SiteLogo href={homeHref} />
          {search}
          <ThemeToggle />
        </Row>
      </div>
      <Separator />
    </header>
  );
}

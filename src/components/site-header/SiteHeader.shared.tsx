import type { ReactNode } from 'react';

import { Row } from '@/components/shared/Row';
import { ThemeToggle } from '@/components/shared/ThemeToggle';
import { Separator } from '@/components/ui/Separator';

type Props = { backLink: ReactNode; search: ReactNode };

export function SiteHeader({ backLink, search }: Props) {
  return (
    <header className="bg-background">
      <div className="mx-auto w-full max-w-page px-6">
        <Row gap="lg" className="h-18 items-center">
          {backLink}
          {search}
          <ThemeToggle />
        </Row>
      </div>
      <Separator />
    </header>
  );
}

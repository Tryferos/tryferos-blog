import { IconArrowLeft } from '@tabler/icons-react';

import { Column } from '@/components/shared/Column';
import { Link } from '@/components/shared/Link';
import { PageMain } from '@/components/shared/PageMain';
import { Row } from '@/components/shared/Row';
import { ThemeToggle } from '@/components/shared/theme-toggle/ThemeToggle';
import { ownerName } from '@/data/site.config';
import { MascotStage } from './components/MascotStage';

export function MascotsScreen() {
  return (
    <Column className="min-h-dvh w-full overflow-clip">
      <header className="mx-auto w-full max-w-page px-6">
        <Row className="h-18 items-center justify-between">
          <Link href="/" variant="ghost" className="-ml-2.5">
            <IconArrowLeft aria-hidden data-icon="inline-start" />
            {ownerName}
          </Link>
          <ThemeToggle />
        </Row>
      </header>
      <PageMain topSpace="lg" className="flex flex-col">
        <Column gap="2xl" className="flex-1 justify-center">
          <Column gap="sm" className="items-center text-center">
            <h1 className="text-3xl font-semibold">Mascots</h1>
            <p className="text-lg text-balance text-muted-foreground">
              Poke them, throw them or leave them alone until they nap.
            </p>
          </Column>
          <MascotStage />
        </Column>
      </PageMain>
    </Column>
  );
}

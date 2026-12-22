'use client';

import { IconArrowLeft } from '@tabler/icons-react';

import { Column } from '@/components/shared/Column';
import { Link } from '@/components/shared/Link';
import { PageMain } from '@/components/shared/PageMain';
import { Row } from '@/components/shared/Row';
import { ThemeToggle } from '@/components/shared/theme-toggle/ThemeToggle';
import { ownerName } from '@/data/site.config';
import { LetterDesk } from './components/letter-form/LetterDesk.shared';
import { LetterSent } from './components/letter-sent/LetterSent.shared';
import { useLetterScene } from './hooks/useLetterScene';

export function ContactScreen() {
  const {
    scope,
    signedOn,
    glance,
    isSending,
    isShipping,
    isSent,
    signLetter,
    returnLetter,
    shipLetter,
    writeAnother,
  } = useLetterScene();

  return (
    <Column className="min-h-dvh w-full overflow-clip">
      <header className="mx-auto w-full max-w-page px-6">
        <Row className="h-18 items-center justify-between">
          <Link href="/" variant="ghost" className="-ml-2.5" prefetch>
            <IconArrowLeft aria-hidden data-icon="inline-start" />
            {ownerName}
          </Link>
          <ThemeToggle />
        </Row>
      </header>
      <PageMain topSpace="lg" className="flex flex-col">
        {isSent ? (
          <LetterSent onWriteAnother={writeAnother} />
        ) : (
          <LetterDesk
            sceneRef={scope}
            isSending={isSending}
            isShipping={isShipping}
            signedOn={signedOn}
            glance={glance}
            courier={{
              onSign: signLetter,
              onReturned: returnLetter,
              onDelivered: shipLetter,
            }}
          />
        )}
      </PageMain>
    </Column>
  );
}

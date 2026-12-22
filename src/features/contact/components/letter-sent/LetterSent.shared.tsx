import { IconArrowLeft } from '@tabler/icons-react';

import { Column } from '@/components/shared/Column';
import { Link } from '@/components/shared/Link';
import { Reveal } from '@/components/shared/Reveal';
import { Row } from '@/components/shared/Row';
import { Button } from '@/components/ui/Button';
import { FlyingLetter } from './FlyingLetter';

type Props = { onWriteAnother: () => void };

export function LetterSent({ onWriteAnother }: Props) {
  return (
    <Column
      render={<section />}
      gap="lg"
      className="flex-1 items-center justify-center text-center"
    >
      <Reveal part="header" position={0}>
        <FlyingLetter />
      </Reveal>
      <Column render={<Reveal part="header" position={1} />} gap="sm">
        <h1
          ref={focusHeading}
          tabIndex={-1}
          className="text-3xl font-semibold outline-none"
        >
          Your letter is on its way
        </h1>
        <p className="text-lg text-balance text-muted-foreground">
          Thanks for writing. I’ll reply to the email you signed it with.
        </p>
      </Column>
      <Row
        render={<Reveal part="header" position={2} />}
        gap="sm"
        wrap
        className="justify-center"
      >
        <Link href="/" variant="default" size="pill">
          <IconArrowLeft aria-hidden data-icon="inline-start" />
          Back home
        </Link>
        <Button variant="ghost" size="pill" onClick={onWriteAnother}>
          Write another
        </Button>
      </Row>
    </Column>
  );
}

function focusHeading(heading: HTMLHeadingElement | null) {
  heading?.focus();
}

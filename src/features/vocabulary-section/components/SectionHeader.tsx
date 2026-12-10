import { IconArrowLeft } from '@tabler/icons-react';

import { Link } from '@/components/shared/Link';
import { Row } from '@/components/shared/Row';
import { ThemeToggle } from '@/components/shared/ThemeToggle';
import { vocabularyHref } from '@/data/vocabulary.config';

export function SectionHeader() {
  return (
    <header className="mx-auto w-full max-w-page px-6">
      <Row gap="md" className="h-18 items-center justify-between">
        <Link href={vocabularyHref} variant="ghost">
          <IconArrowLeft aria-hidden data-icon="inline-start" />
          AI Vocabulary
        </Link>
        <ThemeToggle />
      </Row>
    </header>
  );
}

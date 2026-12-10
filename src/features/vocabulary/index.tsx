import { IconArrowLeft } from '@tabler/icons-react';

import { Link } from '@/components/shared/Link';
import { PageMain } from '@/components/shared/PageMain';
import { Reveal } from '@/components/shared/Reveal';
import { Row } from '@/components/shared/Row';
import { ThemeToggle } from '@/components/shared/ThemeToggle';
import { ownerName } from '@/data/site.config';
import { vocabularySections } from '@/data/vocabulary.sections';
import { SectionListItem } from './components/SectionListItem';

export function VocabularyScreen() {
  return (
    <>
      <header className="mx-auto w-full max-w-page px-6">
        <Row gap="md" className="h-18 items-center justify-between">
          <Link href="/" variant="ghost">
            <IconArrowLeft aria-hidden data-icon="inline-start" />
            {ownerName}
          </Link>
          <ThemeToggle />
        </Row>
      </header>
      <PageMain className="pt-6">
        <Reveal part="header" render={<header />} className="mb-14 max-w-2xl">
          <h1 className="text-4xl/tight font-semibold text-balance sm:text-5xl/tight">
            AI Vocabulary
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-prose">
            The words that get you a precise result out of a model, one field at
            a time.
          </p>
        </Reveal>
        <ol className="grid gap-x-9 gap-y-12 sm:grid-cols-2">
          {vocabularySections.map(section => (
            <SectionListItem key={section.slug} section={section} />
          ))}
        </ol>
      </PageMain>
    </>
  );
}

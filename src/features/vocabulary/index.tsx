import { IconArrowLeft } from '@tabler/icons-react';

import { Column } from '@/components/shared/Column';
import { Link } from '@/components/shared/Link';
import { PageMain } from '@/components/shared/PageMain';
import { Reveal } from '@/components/shared/Reveal';
import { Row } from '@/components/shared/Row';
import { ThemeToggle } from '@/components/shared/ThemeToggle';
import { ownerName } from '@/data/site.config';
import { NoMatches } from './components/term-filter/NoMatches';
import { TermFilter } from './components/term-filter/TermFilter';
import { TermSearch } from './components/term-filter/TermSearch';
import { TermGroupSection } from './components/term-group-section/TermGroupSection';
import { VocabularyMap } from './components/vocabulary-map/VocabularyMap';
import { termGroups } from './data/vocabulary.groups';
import * as termModel from './models/term.model';

export function VocabularyScreen() {
  const entries = termGroups.flatMap(group =>
    group.terms.map(term => termModel.indexEntry(group, term)),
  );

  return (
    <TermFilter entries={entries}>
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
        <Reveal
          part="header"
          render={<header />}
          className="grid items-center gap-10 lg:grid-cols-2"
        >
          <div className="min-w-0">
            <h1 className="text-4xl/tight font-semibold text-balance sm:text-5xl/tight">
              AI Vocabulary
            </h1>
            <p className="mt-4 mb-8 text-lg leading-relaxed text-prose">
              The design words that get you a precise UI out of a model. Each
              term has a printed plate and what it means. Hover a plate to copy
              a ready-made prompt line.
            </p>
            <TermSearch />
          </div>
          <VocabularyMap groups={termGroups.map(termModel.mapGroup)} />
        </Reveal>
        <Column gap="2xl" className="mt-18">
          {termGroups.map((group, position) => (
            <TermGroupSection
              key={group.slug}
              group={group}
              position={position}
            />
          ))}
          <NoMatches />
        </Column>
      </PageMain>
    </TermFilter>
  );
}

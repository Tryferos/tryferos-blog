import { IconArrowLeft } from '@tabler/icons-react';

import { CopySnippet } from '@/components/shared/CopySnippet';
import { Eyebrow } from '@/components/shared/Eyebrow';
import { Grid } from '@/components/shared/Grid';
import { Link } from '@/components/shared/Link';
import { PageBreadcrumb } from '@/components/shared/PageBreadcrumb';
import { PageMain } from '@/components/shared/PageMain';
import { Reveal } from '@/components/shared/Reveal';
import { Spacer } from '@/components/shared/Spacer';
import { SiteHeader } from '@/components/site-header/SiteHeader.shared';
import { VocabularySearch } from '@/components/site-header/VocabularySearch.shared';
import { vocabularyHref } from '@/data/vocabulary.config';
import * as termModel from '@/models/term.model';
import * as vocabularySectionModel from '@/models/vocabulary-section.model';
import type {
  Term,
  TermExample,
  TermGroup,
  VocabularySection,
} from '@/types/vocabulary.types';

import { ThemedShot } from './components/ThemedShot';

type Props = {
  section: VocabularySection;
  group: TermGroup;
  term: Term;
  example: TermExample;
};

export function TermExampleScreen({ section, group, term, example }: Props) {
  const sectionHref = vocabularySectionModel.href(section);
  return (
    <>
      <SiteHeader homeHref={vocabularyHref} search={<VocabularySearch />} />
      <PageMain>
        <PageBreadcrumb
          crumbs={[
            { href: vocabularyHref, label: 'AI Vocabulary' },
            { href: sectionHref, label: section.title },
          ]}
          current={term.name}
        />
        <Spacer size="lg" />
        <Reveal part="header" className="max-w-2xl">
          <h1 className="text-4xl/tight font-semibold text-balance sm:text-5xl/tight">
            {term.name}
          </h1>
          <Spacer size="md" />
          <p className="text-lg leading-relaxed text-prose">{term.meaning}</p>
        </Reveal>
        <Spacer size="xl" />
        <Grid gap="xl" className="sm:grid-cols-2">
          {example.images.map((image, index) => {
            const label = `Example ${String(index + 1)}`;
            return (
              <figure key={image.light}>
                <Eyebrow>{label}</Eyebrow>
                <Spacer size="sm" />
                <div className="relative aspect-4/5 w-full overflow-hidden rounded-xl border bg-background">
                  <ThemedShot
                    image={image}
                    alt={`${label} of ${term.name.toLowerCase()}`}
                    isPriority
                  />
                </div>
              </figure>
            );
          })}
        </Grid>
        <Spacer size="xl" />
        <div className="max-w-2xl">
          <CopySnippet title="The words in the prompt" text={example.prompt} />
        </div>
        <Spacer size="xl" />
        <Link
          href={`${sectionHref}#${termModel.id(group, term)}`}
          variant="ghost"
          className="-ml-2.5"
        >
          <IconArrowLeft />
          Back to {section.title.toLowerCase()}
        </Link>
      </PageMain>
    </>
  );
}

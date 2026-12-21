import { Eyebrow } from '@/components/shared/Eyebrow';
import { Grid } from '@/components/shared/Grid';
import { PageBreadcrumb } from '@/components/shared/PageBreadcrumb';
import { PageMain } from '@/components/shared/PageMain';
import { Reveal } from '@/components/shared/Reveal';
import { Spacer } from '@/components/shared/Spacer';
import { vocabularyHref } from '@/data/vocabulary.config';
import * as termModel from '@/models/term.model';
import * as vocabularySectionModel from '@/models/vocabulary-section.model';
import type {
  Term,
  TermExample,
  TermGroup,
  VocabularySection,
} from '@/types/vocabulary.types';

import { ShadowExample } from './components/layered-shadows/ShadowExample';
import { SeparationExplorer } from './components/list-separation/SeparationExplorer';
import { BackToSectionLink } from '@/components/shared/BackToSectionLink';
import { UiStyleExplorer } from './components/music-player/UiStyleExplorer';
import { ThemedShot } from './components/ThemedShot';
import { priorityShotCount } from './data/example.config';

type Props = {
  section: VocabularySection;
  group: TermGroup;
  term: Term;
  example: TermExample;
};

export function TermExampleScreen({ section, group, term, example }: Props) {
  const sectionHref = vocabularySectionModel.href(section);
  const crumbs = [
    { href: vocabularyHref, label: 'AI Vocabulary' },
    { href: sectionHref, label: section.title },
  ];
  const termId = termModel.id(group, term);
  const uiStyleTabs = termModel.uiStyleTabs(section, group);
  const uiStyleTab = uiStyleTabs.find(tab => tab.id === termId);
  const separationShots = example.shots.filter(shot => 'separation' in shot);
  const hasSeparationShots = separationShots.length > 0;
  if (uiStyleTab)
    return (
      <PageMain>
        <UiStyleExplorer
          crumbs={crumbs}
          sectionTitle={section.title}
          tabs={uiStyleTabs}
          initialTab={uiStyleTab}
        />
      </PageMain>
    );
  return (
    <PageMain>
      <PageBreadcrumb crumbs={crumbs} current={term.name} />
      <Spacer size="lg" />
      <Reveal part="header" className="max-w-2xl">
        <h1 className="text-4xl/tight font-semibold text-balance sm:text-5xl/tight">
          {term.name}
        </h1>
        <Spacer size="md" />
        <p className="text-lg leading-relaxed text-prose">{term.meaning}</p>
      </Reveal>
      <Spacer size="xl" />
      {hasSeparationShots ? (
        <Reveal part="section" position={0}>
          <SeparationExplorer shots={separationShots} />
        </Reveal>
      ) : (
        <Grid gap="lg" className="sm:grid-cols-2">
          {example.shots.map((shot, index) => (
            <Reveal
              key={shot.label}
              part="section"
              position={index}
              render={<figure />}
            >
              <Eyebrow>{shot.label}</Eyebrow>
              <Spacer size="sm" />
              {'shadow' in shot && (
                <ShadowExample
                  shadow={shot.shadow}
                  description={shot.description}
                />
              )}
              {'image' in shot && (
                <div className="relative aspect-4/5 w-full overflow-hidden rounded-xl border bg-background">
                  <ThemedShot
                    image={shot.image}
                    alt={`${shot.label} in ${term.name.toLowerCase()}`}
                    isPriority={index < priorityShotCount}
                  />
                </div>
              )}
            </Reveal>
          ))}
        </Grid>
      )}
      <Spacer size="xl" />
      <Reveal part="section" position={example.shots.length}>
        <BackToSectionLink
          href={`${sectionHref}#${termId}`}
          sectionTitle={section.title}
        />
      </Reveal>
    </PageMain>
  );
}

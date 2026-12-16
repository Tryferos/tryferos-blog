import { IconArrowLeft } from '@tabler/icons-react';

import { Link } from '@/components/shared/Link';
import { PageBreadcrumb } from '@/components/shared/PageBreadcrumb';
import { PageMain } from '@/components/shared/PageMain';
import { Reveal } from '@/components/shared/Reveal';
import { Spacer } from '@/components/shared/Spacer';
import { sceneDevices } from '@/data/scene.devices';
import { vocabularyHref } from '@/data/vocabulary.config';
import * as termModel from '@/models/term.model';
import * as vocabularySectionModel from '@/models/vocabulary-section.model';
import type {
  Term,
  TermBreakdown,
  TermGroup,
  VocabularySection,
} from '@/types/vocabulary.types';

import { SceneExamples } from './components/SceneExamples';

const trailingBreakdownSections = 2;
const backLinkPosition = sceneDevices.length + trailingBreakdownSections;

type Props = {
  section: VocabularySection;
  group: TermGroup;
  term: Term;
  breakdown: TermBreakdown;
};

export function TermBreakdownScreen({
  section,
  group,
  term,
  breakdown,
}: Props) {
  const sectionHref = vocabularySectionModel.href(section);
  return (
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
      <SceneExamples scene={breakdown.scene} />
      <Spacer size="xl" />
      <Reveal part="section" position={backLinkPosition}>
        <Link
          href={`${sectionHref}#${termModel.id(group, term)}`}
          variant="ghost"
          className="-ml-2.5"
          prefetch
        >
          <IconArrowLeft />
          Back to {section.title.toLowerCase()}
        </Link>
      </Reveal>
    </PageMain>
  );
}

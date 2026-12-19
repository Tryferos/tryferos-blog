import { Grid } from '@/components/shared/Grid';
import { Reveal } from '@/components/shared/Reveal';
import { SectionIllustration } from '@/components/shared/SectionIllustration';
import { Spacer } from '@/components/shared/Spacer';
import type { VocabularySection } from '@/types/vocabulary.types';

import { overviewSection } from '../data/overview.section';

type Props = { section: VocabularySection };

export function SectionHeader({ section }: Props) {
  return (
    <Grid
      render={<header id={overviewSection.id} />}
      gap="lg"
      className="scroll-mt-24 items-start lg:grid-cols-2"
    >
      <Reveal part="header" className="min-w-0 max-w-2xl">
        <h1 className="text-4xl/tight font-semibold text-balance sm:text-5xl/tight">
          {section.title}
        </h1>
        <Spacer size="md" />
        <p className="text-lg leading-relaxed text-prose">
          {section.description}
        </p>
      </Reveal>
      <SectionIllustration section={section} isAnimated />
    </Grid>
  );
}

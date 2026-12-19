import { Eyebrow } from '@/components/shared/Eyebrow';
import { Grid } from '@/components/shared/Grid';
import { Reveal } from '@/components/shared/Reveal';
import { Row } from '@/components/shared/Row';
import { Spacer } from '@/components/shared/Spacer';
import { Separator } from '@/components/ui/Separator';
import * as termModel from '@/models/term.model';
import type { TermGroup, VocabularySection } from '@/types/vocabulary.types';

import { areaHeadings } from '../../data/area.headings';
import { TermCard } from './TermCard';
import { TermItem } from './TermItem';

type Props = {
  section: VocabularySection;
  group: TermGroup;
  position: number;
};

export function TermGroupSection({ section, group, position }: Props) {
  const areaHeading = areaHeadings[group.slug];
  const titleId = `${group.slug}-title`;
  return (
    <Reveal
      part="section"
      position={position}
      render={<section />}
      id={group.slug}
      aria-labelledby={titleId}
      className="-m-4 scroll-mt-20 p-4 render-when-near"
    >
      {areaHeading !== undefined && (
        <>
          <Eyebrow>{areaHeading}</Eyebrow>
          <Spacer size="sm" />
        </>
      )}
      <Row gap="md" className="items-center">
        <h2 id={titleId} className="text-2xl font-semibold">
          {group.title}
        </h2>
        <Separator className="flex-1" />
        <span className="shrink-0 text-sm text-muted-foreground">
          {group.terms.length} terms
        </span>
      </Row>
      <Spacer size="sm" />
      <p className="max-w-article text-muted-foreground">{group.description}</p>
      <Spacer size="lg" />
      <Grid render={<ol />} gap="xl" className="sm:grid-cols-2 xl:grid-cols-3">
        {group.terms.map(term => {
          const id = termModel.id(group, term);
          return (
            <TermItem key={id} id={id} aliases={term.aliases}>
              <TermCard
                term={term}
                example={termModel.example(group, term)}
                breakdown={termModel.breakdown(group, term)}
                plateHref={termModel.plateHref(section, group, term)}
                trackedTerm={{ section: section.slug, term: id }}
                detailHref={
                  termModel.hasDetail(group, term)
                    ? termModel.detailHref(section, group, term)
                    : undefined
                }
              />
            </TermItem>
          );
        })}
      </Grid>
    </Reveal>
  );
}

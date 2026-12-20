import { Eyebrow } from '@/components/shared/Eyebrow';
import { Grid } from '@/components/shared/Grid';
import { Row } from '@/components/shared/Row';
import { Spacer } from '@/components/shared/Spacer';
import { Separator } from '@/components/ui/Separator';
import type { VocabularySectionSlug } from '@/types/vocabulary.types';

import type { SerializedTermGroup } from '../../types/serialized-term.types';
import { TermCard } from './TermCard';
import { TermGroupFrame } from './TermGroupFrame';
import { TermItem } from './TermItem';

const eagerGroupCount = 2;

type Props = {
  sectionSlug: VocabularySectionSlug;
  group: SerializedTermGroup;
  position: number;
};

export function TermGroupSection({ sectionSlug, group, position }: Props) {
  const titleId = `${group.slug}-title`;
  const isDeferred = position >= eagerGroupCount;

  return (
    <TermGroupFrame
      id={group.slug}
      titleId={titleId}
      position={position}
      isDeferred={isDeferred}
    >
      {group.areaHeading !== undefined && (
        <>
          <Eyebrow>{group.areaHeading}</Eyebrow>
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
        {group.terms.map(term => (
          <TermItem key={term.id} id={term.id} aliases={term.aliases}>
            <TermCard
              sectionSlug={sectionSlug}
              term={term}
              isDeferred={isDeferred}
            />
          </TermItem>
        ))}
      </Grid>
    </TermGroupFrame>
  );
}

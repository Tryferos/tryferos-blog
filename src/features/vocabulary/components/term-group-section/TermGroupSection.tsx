import { Reveal } from '@/components/shared/Reveal';
import { Row } from '@/components/shared/Row';
import { Separator } from '@/components/ui/Separator';
import * as termModel from '../../models/term.model';
import type { TermGroup } from '../../types/vocabulary.types';
import { FilterableSection } from '../term-filter/FilterableSection';
import { FilterableTerm } from '../term-filter/FilterableTerm';

import { TermCard } from './TermCard';

type Props = { group: TermGroup; position: number };

export function TermGroupSection({ group, position }: Props) {
  const titleId = `${group.slug}-title`;
  return (
    <FilterableSection termIds={termModel.mapGroup(group).termIds}>
      <Reveal
        part="section"
        position={position}
        render={<section />}
        id={group.slug}
        aria-labelledby={titleId}
        className="scroll-mt-16"
      >
        <Row gap="md" className="items-center">
          <h2 id={titleId} className="shrink-0 text-2xl font-semibold">
            {group.title}
          </h2>
          <Separator className="flex-1" />
          <span className="shrink-0 text-sm text-muted-foreground">
            {group.terms.length} terms
          </span>
        </Row>
        <p className="mt-2 text-muted-foreground">{group.description}</p>
        <ol className="mt-8 grid gap-x-9 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {group.terms.map(term => {
            const id = termModel.id(group, term);
            return (
              <FilterableTerm key={id} id={id}>
                <TermCard term={term} plateId={id} />
              </FilterableTerm>
            );
          })}
        </ol>
      </Reveal>
    </FilterableSection>
  );
}

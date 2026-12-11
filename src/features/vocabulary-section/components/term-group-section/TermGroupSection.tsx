import { Reveal } from '@/components/shared/Reveal';
import { Row } from '@/components/shared/Row';
import { Separator } from '@/components/ui/Separator';
import * as termModel from '@/models/term.model';
import type { TermGroup, VocabularySection } from '@/types/vocabulary.types';

import { TermCard } from './TermCard';
import { TermItem } from './TermItem';

type Props = {
  section: VocabularySection;
  group: TermGroup;
  position: number;
};

export function TermGroupSection({ section, group, position }: Props) {
  const titleId = `${group.slug}-title`;
  return (
    <Reveal
      part="section"
      position={position}
      render={<section />}
      id={group.slug}
      aria-labelledby={titleId}
      className="-m-3 scroll-mt-21 p-3 render-when-near"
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
      <ol className="mt-8 grid gap-x-9 gap-y-12 transition-all duration-450 ease-out-quint motion-reduce:transition-none group-data-[view=names]/term-view:gap-y-3 sm:grid-cols-2 xl:grid-cols-3">
        {group.terms.map(term => {
          const id = termModel.id(group, term);
          return (
            <TermItem key={id} id={id}>
              <TermCard
                term={term}
                plateHref={termModel.plateHref(section, group, term)}
              />
            </TermItem>
          );
        })}
      </ol>
    </Reveal>
  );
}

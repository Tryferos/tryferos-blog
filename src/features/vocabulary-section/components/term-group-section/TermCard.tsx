import { CopyButton } from '@/components/shared/CopyButton';
import { Spacer } from '@/components/shared/Spacer';
import { Item } from '@/components/ui/Item';
import { TermPlate } from '@/components/shared/TermPlate';
import type { Term } from '@/types/vocabulary.types';

type Props = { term: Term; plateHref: string };

export function TermCard({ term, plateHref }: Props) {
  return (
    <Item variant="plain" size="flush" className="items-start">
      <Item.Header>
        <div className="collapsible w-full group-data-[view=names]/term-view:collapsed group-data-[view=text]/term-view:collapsed">
          <TermPlate href={plateHref} />
          <Spacer size="sm" />
        </div>
      </Item.Header>
      <Item.Content>
        <Item.Title size="lg-static">
          <CopyButton value={term.name}>{term.name}</CopyButton>
        </Item.Title>
        <div className="collapsible group-data-[view=names]/term-view:collapsed">
          <Item.Description>{term.meaning}</Item.Description>
        </div>
      </Item.Content>
    </Item>
  );
}

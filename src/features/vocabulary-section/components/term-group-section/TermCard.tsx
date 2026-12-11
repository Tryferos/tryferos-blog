import { CopyButton } from '@/components/shared/CopyButton';
import { Item } from '@/components/ui/Item';
import { TermPlate } from '@/components/shared/TermPlate';
import type { Term } from '@/types/vocabulary.types';

type Props = { term: Term; plateId: string };

export function TermCard({ term, plateId }: Props) {
  return (
    <Item variant="plain" size="flush" className="items-start">
      <Item.Header className="mb-2.5 group-data-[view=names]/term-view:hidden group-data-[view=text]/term-view:hidden">
        <TermPlate plateId={plateId} />
      </Item.Header>
      <Item.Content>
        <Item.Title size="lg-static">
          <CopyButton value={term.name}>{term.name}</CopyButton>
        </Item.Title>
        <Item.Description className="group-data-[view=names]/term-view:hidden">
          {term.meaning}
        </Item.Description>
      </Item.Content>
    </Item>
  );
}

import { Item } from '@/components/ui/Item';
import { TermPlate } from '@/components/shared/TermPlate';
import type { Term } from '@/types/vocabulary.types';

type Props = { term: Term; plateId: string };

export function TermCard({ term, plateId }: Props) {
  return (
    <Item variant="plain" size="flush" className="items-start">
      <Item.Header className="mb-2.5 group-data-[view=text]/term-view:hidden">
        <TermPlate plateId={plateId} />
      </Item.Header>
      <Item.Content>
        <Item.Title size="lg-static">{term.name}</Item.Title>
        <Item.Description>{term.meaning}</Item.Description>
      </Item.Content>
    </Item>
  );
}

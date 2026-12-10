import { CopyButton } from '@/components/shared/CopyButton';
import { Item } from '@/components/ui/Item';
import { TermPlate } from '@/components/shared/TermPlate';
import type { Term } from '@/types/vocabulary.types';

type Props = { term: Term; plateId: string };

export function TermCard({ term, plateId }: Props) {
  return (
    <Item variant="plain" size="flush" className="items-start">
      <Item.Header className="group/plate relative mb-2.5">
        <TermPlate plateId={plateId} />
        <div className="absolute top-2 right-2 opacity-0 transition-opacity group-hover/plate:opacity-100 focus-within:opacity-100 has-data-popup-open:opacity-100 pointer-coarse:opacity-100">
          <CopyButton value={term.prompt} />
        </div>
      </Item.Header>
      <Item.Content>
        <Item.Title size="lg-static">{term.name}</Item.Title>
        <Item.Description>{term.meaning}</Item.Description>
      </Item.Content>
    </Item>
  );
}

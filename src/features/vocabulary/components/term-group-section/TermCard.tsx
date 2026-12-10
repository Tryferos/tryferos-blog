import { CopyButton } from '@/components/shared/CopyButton';
import { Row } from '@/components/shared/Row';
import { Item } from '@/components/ui/Item';
import { TermPlate } from './TermPlate';
import type { Term } from '../../types/vocabulary.types';

type Props = { term: Term; plateId: string };

export function TermCard({ term, plateId }: Props) {
  return (
    <Item variant="plain" size="flush" className="items-start">
      <Item.Header className="mb-2.5">
        <TermPlate plateId={plateId} />
      </Item.Header>
      <Item.Content>
        <Item.Title size="lg">{term.name}</Item.Title>
        <Item.Description>{term.meaning}</Item.Description>
        <Row gap="sm" className="mt-2 items-start">
          <q className="flex-1 text-sm leading-relaxed text-prose">
            {term.prompt}
          </q>
          <CopyButton value={term.prompt} />
        </Row>
      </Item.Content>
    </Item>
  );
}

'use client';

import { Item } from '@/components/ui/Item';
import { TermPlate } from '@/components/shared/TermPlate';
import { copyToClipboard } from '@/lib/copy-to-clipboard';
import type { Term } from '@/types/vocabulary.types';

type Props = { term: Term; plateId: string };

export function TermCard({ term, plateId }: Props) {
  return (
    <Item
      variant="plain"
      size="flush"
      render={<button type="button" aria-label={`Copy “${term.name}”`} />}
      onClick={() => {
        void copyToClipboard(term.name, `Copied “${term.name}”`);
      }}
      className="cursor-pointer items-start text-left"
    >
      <Item.Header className="mb-2.5 group-data-[view=names]/term-view:hidden group-data-[view=text]/term-view:hidden">
        <TermPlate plateId={plateId} />
      </Item.Header>
      <Item.Content>
        <Item.Title size="lg-static">{term.name}</Item.Title>
        <Item.Description className="group-data-[view=names]/term-view:hidden">
          {term.meaning}
        </Item.Description>
      </Item.Content>
    </Item>
  );
}

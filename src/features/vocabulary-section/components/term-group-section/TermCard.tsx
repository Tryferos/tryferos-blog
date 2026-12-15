import { IconArrowsDiff } from '@tabler/icons-react';

import { CopyButton } from '@/components/shared/CopyButton';
import { Link } from '@/components/shared/Link';
import { Spacer } from '@/components/shared/Spacer';
import { Item } from '@/components/ui/Item';
import { TermPlate } from '@/components/shared/TermPlate';
import type { Term } from '@/types/vocabulary.types';

type Props = { term: Term; plateHref: string; beforeAfterHref?: string };

export function TermCard({ term, plateHref, beforeAfterHref }: Props) {
  return (
    <Item variant="plain" size="flush" className="items-start">
      <Item.Header>
        <div className="collapsible w-full group-data-[view=names]/term-view:collapsed group-data-[view=text]/term-view:collapsed">
          <div className="relative">
            <TermPlate href={plateHref} />
            {beforeAfterHref !== undefined && (
              <Link
                href={beforeAfterHref}
                variant="outline"
                size="sm"
                className="absolute top-2 right-2 opacity-0 transition-opacity group-hover/term:opacity-100 focus-visible:opacity-100 pointer-coarse:opacity-100"
              >
                <IconArrowsDiff />
                Before / after
              </Link>
            )}
          </div>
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

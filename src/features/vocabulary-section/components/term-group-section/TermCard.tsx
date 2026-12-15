import { IconArrowRight, IconPhoto } from '@tabler/icons-react';
import NextLink from 'next/link';

import { CopyButton } from '@/components/shared/CopyButton';
import { Link } from '@/components/shared/Link';
import { Spacer } from '@/components/shared/Spacer';
import { Item } from '@/components/ui/Item';
import { TermPlate } from '@/components/shared/TermPlate';
import type { Term } from '@/types/vocabulary.types';

type Props = { term: Term; plateHref: string; exampleHref?: string };

export function TermCard({ term, plateHref, exampleHref }: Props) {
  return (
    <Item variant="plain" size="flush" className="items-start">
      <Item.Header>
        <div className="collapsible w-full group-data-[view=names]/term-view:collapsed group-data-[view=text]/term-view:collapsed">
          {exampleHref === undefined ? (
            <TermPlate href={plateHref} />
          ) : (
            <NextLink
              href={exampleHref}
              tabIndex={-1}
              aria-hidden
              className="block rounded-lg transition-opacity hover:opacity-85"
            >
              <TermPlate href={plateHref} />
            </NextLink>
          )}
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
        {term.example && exampleHref !== undefined && (
          <>
            <Spacer size="xs" />
            <Link
              href={exampleHref}
              variant="outline"
              size="sm"
              className="self-start"
            >
              <IconPhoto />
              {term.example.shots.length} examples
              <IconArrowRight />
            </Link>
          </>
        )}
      </Item.Content>
    </Item>
  );
}

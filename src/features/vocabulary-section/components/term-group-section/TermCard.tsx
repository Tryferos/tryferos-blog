import { IconArrowRight, IconPhoto, IconSparkles } from '@tabler/icons-react';

import { CopyButton } from '@/components/shared/CopyButton';
import { Link } from '@/components/shared/Link';
import { Spacer } from '@/components/shared/Spacer';
import { Item } from '@/components/ui/Item';
import { TermMedia } from './TermMedia';
import type {
  Term,
  TermBreakdown,
  TermExample,
} from '@/types/vocabulary.types';

type Props = {
  term: Term;
  example?: TermExample;
  breakdown?: TermBreakdown;
  plateHref: string;
  exampleHref?: string;
};

export function TermCard({
  term,
  example,
  breakdown,
  plateHref,
  exampleHref,
}: Props) {
  return (
    <Item variant="plain" size="flush" className="items-start">
      <Item.Header>
        <div className="collapsible w-full group-data-[view=names]/term-view:collapsed group-data-[view=text]/term-view:collapsed">
          <TermMedia
            scene={breakdown?.scene}
            plateHref={plateHref}
            exampleHref={exampleHref}
          />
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
        {breakdown && exampleHref !== undefined && (
          <>
            <Spacer size="xs" />
            <Link
              href={exampleHref}
              variant="outline"
              size="sm"
              className="self-start"
              prefetch
            >
              <IconSparkles />
              View breakdown
              <IconArrowRight />
            </Link>
          </>
        )}
        {example && exampleHref !== undefined && (
          <>
            <Spacer size="xs" />
            <Link
              href={exampleHref}
              variant="outline"
              size="sm"
              className="self-start"
              prefetch
            >
              <IconPhoto />
              {example.shots.length} examples
              <IconArrowRight />
            </Link>
          </>
        )}
      </Item.Content>
    </Item>
  );
}

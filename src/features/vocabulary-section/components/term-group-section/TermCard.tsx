import { IconArrowRight, IconPhoto, IconSparkles } from '@tabler/icons-react';

import { Link } from '@/components/shared/Link';
import { Spacer } from '@/components/shared/Spacer';
import { Item } from '@/components/ui/Item';
import { termOpenTriggers } from '@/data/analytics.events';
import type { VocabularySectionSlug } from '@/types/vocabulary.types';

import type { SerializedTermItem } from '../../types/serialized-term.types';
import { TermCopyButton } from './TermCopyButton';
import { TermDetailLink } from './TermDetailLink';
import { TermMedia } from './TermMedia';

type Props = {
  sectionSlug: VocabularySectionSlug;
  term: SerializedTermItem;
  isDeferred: boolean;
};

export function TermCard({ sectionSlug, term, isDeferred }: Props) {
  const trackedTerm = { section: sectionSlug, term: term.id };
  const isBreakdown = term.isBreakdown === true;
  const hasExample = term.exampleLabel !== undefined;

  return (
    <Item variant="plain" size="flush" className="items-start">
      <Item.Header>
        <div className="collapsible w-full group-data-[view=names]/term-view:collapsed group-data-[view=text]/term-view:collapsed">
          <TermMedia
            scene={term.scene}
            plateHref={term.plateHref}
            detailHref={term.detailHref}
            trackedTerm={trackedTerm}
            isDeferred={isDeferred}
          />
          <Spacer size="sm" />
        </div>
      </Item.Header>
      <Item.Content>
        <Item.Title size="lg-static">
          <TermCopyButton value={term.name}>{term.name}</TermCopyButton>
        </Item.Title>
        <div className="collapsible group-data-[view=names]/term-view:collapsed">
          <Item.Description variant="detail">
            {term.meaning}
            {term.related && (
              <>
                {' '}
                <Link
                  size="inline"
                  className="mx-0 px-0"
                  href={term.related.href}
                >
                  {term.related.name}
                  <IconArrowRight />
                </Link>
              </>
            )}
          </Item.Description>
        </div>
        {isBreakdown && term.detailHref !== undefined && (
          <>
            <Spacer size="xs" />
            <TermDetailLink
              href={term.detailHref}
              trackedTerm={trackedTerm}
              trigger={termOpenTriggers.breakdownLink}
              variant="outline"
              size="sm"
              className="self-start"
              prefetch
            >
              <IconSparkles />
              View breakdown
              <IconArrowRight />
            </TermDetailLink>
          </>
        )}
        {hasExample && term.detailHref !== undefined && (
          <>
            <Spacer size="xs" />
            <TermDetailLink
              href={term.detailHref}
              trackedTerm={trackedTerm}
              trigger={termOpenTriggers.examplesLink}
              variant="outline"
              size="sm"
              className="self-start"
              prefetch
            >
              <IconPhoto />
              {term.exampleLabel}
              <IconArrowRight />
            </TermDetailLink>
          </>
        )}
      </Item.Content>
    </Item>
  );
}

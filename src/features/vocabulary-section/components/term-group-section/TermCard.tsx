import { IconArrowRight, IconPhoto, IconSparkles } from '@tabler/icons-react';

import { CopyButton } from '@/components/shared/CopyButton';
import { Link } from '@/components/shared/Link';
import { Spacer } from '@/components/shared/Spacer';
import { Item } from '@/components/ui/Item';
import { copySources, termOpenTriggers } from '@/data/analytics.events';
import { sectionTermGroups } from '@/data/vocabulary/section.term-groups';
import { vocabularySections } from '@/data/vocabulary/vocabulary.sections';
import * as vocabularySectionModel from '@/models/vocabulary-section.model';
import * as termModel from '@/models/term.model';
import { TermDetailLink } from './TermDetailLink';
import { TermMedia } from './TermMedia';
import type { TrackedTerm } from '@/types/analytics.types';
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
  detailHref?: string;
  trackedTerm: TrackedTerm;
};

export function TermCard({
  term,
  example,
  breakdown,
  plateHref,
  detailHref,
  trackedTerm,
}: Props) {
  const related = relatedLink(term.related);
  return (
    <Item variant="plain" size="flush" className="items-start">
      <Item.Header>
        <div className="collapsible w-full group-data-[view=names]/term-view:collapsed group-data-[view=text]/term-view:collapsed">
          <TermMedia
            scene={breakdown?.scene}
            plateHref={plateHref}
            detailHref={detailHref}
            trackedTerm={trackedTerm}
          />
          <Spacer size="sm" />
        </div>
      </Item.Header>
      <Item.Content>
        <Item.Title size="lg-static">
          <CopyButton value={term.name} source={copySources.termName}>
            {term.name}
          </CopyButton>
        </Item.Title>
        <div className="collapsible group-data-[view=names]/term-view:collapsed">
          <Item.Description variant="detail">
            {term.meaning}
            {related && (
              <>
                {' '}
                <Link size="inline" className="mx-0 px-0" href={related.href}>
                  {related.name}
                  <IconArrowRight />
                </Link>
              </>
            )}
          </Item.Description>
        </div>
        {breakdown && detailHref !== undefined && (
          <>
            <Spacer size="xs" />
            <TermDetailLink
              href={detailHref}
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
        {example && detailHref !== undefined && (
          <>
            <Spacer size="xs" />
            <TermDetailLink
              href={detailHref}
              trackedTerm={trackedTerm}
              trigger={termOpenTriggers.examplesLink}
              variant="outline"
              size="sm"
              className="self-start"
              prefetch
            >
              <IconPhoto />
              {example.linkLabel ?? <>{example.shots.length} examples</>}
              <IconArrowRight />
            </TermDetailLink>
          </>
        )}
      </Item.Content>
    </Item>
  );
}

function relatedLink(related: Term['related']) {
  if (related === undefined) return undefined;
  const section = vocabularySectionModel.find(
    vocabularySections,
    related.section,
  );
  const match = termModel.find(sectionTermGroups[related.section], related.id);
  const isMissing = !section || !match;
  if (isMissing) return undefined;
  return termModel.link(section, match.group, match.term);
}

import Link from 'next/link';

import { SectionIllustration } from '@/components/section-illustration/SectionIllustration.shared';
import { MetaLine } from '@/components/shared/MetaLine';
import { Reveal } from '@/components/shared/Reveal';
import { Spacer } from '@/components/shared/Spacer';
import { Badge } from '@/components/ui/Badge';
import { Item } from '@/components/ui/Item';
import { ownerName } from '@/data/site.config';
import { sectionTermGroups } from '@/data/vocabulary/section.term-groups';
import { formatCount } from '@/lib/format-count';
import * as termModel from '@/models/term.model';
import * as vocabularySectionModel from '@/models/vocabulary-section.model';
import type { VocabularySection } from '@/types/vocabulary.types';
import { ArrowTrail } from './ArrowTrail';

type Props = { section: VocabularySection };

export function SectionListItem({ section }: Props) {
  const termGroups = sectionTermGroups[section.slug];

  return (
    <li>
      <Item
        render={<Link href={vocabularySectionModel.href(section)} prefetch />}
        variant="plain"
        size="thumbnail"
      >
        <Item.Media variant="thumbnail">
          <SectionIllustration section={section} isAnimated={false} />
        </Item.Media>
        <Reveal
          part="section"
          position={0}
          render={<Item.Content className="max-sm:basis-full" />}
        >
          <Badge variant="soft">
            {formatCount(termModel.count(termGroups), 'term')}
          </Badge>
          <Item.Title size="xl-static">
            {section.title}
            <ArrowTrail className="text-muted-foreground transition-colors group-hover/item:text-primary" />
          </Item.Title>
          <Item.Description variant="lead">
            {section.description}
          </Item.Description>
          <Spacer size="xs" />
          <MetaLine>
            <span>{ownerName}</span>
            <span>{formatCount(termGroups.length, 'group')}</span>
          </MetaLine>
        </Reveal>
      </Item>
    </li>
  );
}

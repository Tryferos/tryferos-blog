import Link from 'next/link';

import { SectionIllustration } from '@/components/section-illustration/SectionIllustration.shared';
import { Reveal } from '@/components/shared/Reveal';
import { Item } from '@/components/ui/Item';
import * as vocabularySectionModel from '@/models/vocabulary-section.model';
import type { VocabularySection } from '@/types/vocabulary.types';

type Props = { section: VocabularySection };

export function SectionListItem({ section }: Props) {
  return (
    <li>
      <Item
        render={<Link href={vocabularySectionModel.href(section)} />}
        variant="plain"
        size="flush"
        className="items-start"
      >
        <Item.Header className="mb-2.5">
          <SectionIllustration section={section} isAnimated={false} />
        </Item.Header>
        <Reveal part="section" position={0} render={<Item.Content />}>
          <Item.Title size="lg">{section.title}</Item.Title>
          <Item.Description>{section.description}</Item.Description>
        </Reveal>
      </Item>
    </li>
  );
}

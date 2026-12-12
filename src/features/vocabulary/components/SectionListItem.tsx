import { SectionIllustration } from '@/components/section-illustration/SectionIllustration.shared';
import { Reveal } from '@/components/shared/Reveal';
import { PreviewLink } from '@/components/shared/PreviewLink';
import { Item } from '@/components/ui/Item';
import * as vocabularySectionModel from '@/models/vocabulary-section.model';
import type { VocabularySection } from '@/types/vocabulary.types';
import { ArrowTrail } from './ArrowTrail';

type Props = { section: VocabularySection };

export function SectionListItem({ section }: Props) {
  return (
    <li>
      <Item
        render={
          <PreviewLink href={vocabularySectionModel.href(section)} prefetch />
        }
        variant="plain"
        size="flush"
        className="items-start"
      >
        <Item.Header className="mb-2.5">
          <SectionIllustration section={section} isAnimated={false} />
        </Item.Header>
        <Reveal part="section" position={0} render={<Item.Content />}>
          <Item.Title size="lg-static">
            {section.title}
            <ArrowTrail className="text-muted-foreground transition-colors group-hover/item:text-primary" />
          </Item.Title>
          <Item.Description>{section.description}</Item.Description>
        </Reveal>
      </Item>
    </li>
  );
}

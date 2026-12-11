import { IconArrowRight, IconChevronRight } from '@tabler/icons-react';
import { cn } from 'cn';
import Link from 'next/link';

import { SectionIllustration } from '@/components/section-illustration/SectionIllustration.shared';
import { Reveal } from '@/components/shared/Reveal';
import { Item } from '@/components/ui/Item';
import * as vocabularySectionModel from '@/models/vocabulary-section.model';
import type { VocabularySection } from '@/types/vocabulary.types';

const chevronClassName =
  'size-3.5 opacity-0 blur-xs transition-all duration-200 ease-out group-hover/item:opacity-100 group-hover/item:blur-none group-focus-visible/item:opacity-100 group-focus-visible/item:blur-none';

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
          <Item.Title size="lg-static">{section.title}</Item.Title>
          <Item.Description>{section.description}</Item.Description>
          <span
            aria-hidden
            className="mt-1.5 flex items-center text-muted-foreground transition-colors group-hover/item:text-foreground"
          >
            <IconArrowRight className="size-4" />
            <IconChevronRight className={cn(chevronClassName, 'ml-0.5')} />
            <IconChevronRight
              className={cn(
                chevronClassName,
                '-ml-2 group-hover/item:delay-100',
              )}
            />
          </span>
        </Reveal>
      </Item>
    </li>
  );
}

import { IconLetterCase } from '@tabler/icons-react';

import { Column } from '@/components/shared/Column';
import { Row } from '@/components/shared/Row';
import { TermPlate } from '@/components/shared/TermPlate';
import { Command } from '@/components/ui/Command';
import type { SearchResultProps } from '@/types/search.types';
import type { TermLink } from '@/types/vocabulary.types';

import { HighlightedText } from '../HighlightedText.shared';
import { SelectedHint } from '../SelectedHint.shared';

type Props = SearchResultProps<TermLink>;

export function TermResult({ group, link, search, onSelect }: Props) {
  return (
    <Command.Item
      value={link.href}
      keywords={[group.title, link.name, link.meaning]}
      onSelect={onSelect}
      variant="card"
    >
      <div className="md:hidden">
        <TermPlate href={link.plateHref} scene={link.scene} />
      </div>
      <Row gap="sm" className="items-center">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border bg-background text-muted-foreground max-md:hidden">
          <IconLetterCase />
        </span>
        <div className="min-w-0 flex-1 max-md:p-3.5">
          <Column gap="xs">
            <span className="truncate text-base font-medium md:text-sm">
              <HighlightedText text={link.name} search={search} />
            </span>
            <span className="truncate text-xs text-muted-foreground">
              {group.title}
            </span>
            <span className="text-sm leading-relaxed text-muted-foreground md:hidden">
              {link.meaning}
            </span>
          </Column>
        </div>
        <SelectedHint />
      </Row>
    </Command.Item>
  );
}

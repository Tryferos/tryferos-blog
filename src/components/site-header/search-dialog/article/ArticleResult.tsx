import { IconFileText } from '@tabler/icons-react';
import Image from 'next/image';

import { Column } from '@/components/shared/Column';
import { PublishedDate } from '@/components/shared/PublishedDate';
import { Row } from '@/components/shared/Row';
import { Command } from '@/components/ui/Command';
import type { ArticleLink } from '@/types/content.types';
import type { SearchResultProps } from '@/types/search.types';

import { HighlightedText } from '../HighlightedText.shared';
import { SelectedHint } from '../SelectedHint.shared';
import { ArticleAvailability } from './ArticleAvailability.shared';

type Props = SearchResultProps<ArticleLink>;

export function ArticleResult({ group, link, search, onSelect }: Props) {
  return (
    <Command.Item
      value={link.href}
      keywords={[group.title, link.title, link.description]}
      onSelect={onSelect}
      variant="card"
    >
      <Image
        src={link.illustration.src}
        alt=""
        sizes="calc(100vw - 2rem)"
        className="h-auto w-full md:hidden"
      />
      <Row gap="sm" className="items-center">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border bg-background text-muted-foreground max-md:hidden">
          <IconFileText />
        </span>
        <div className="min-w-0 flex-1 max-md:p-3.5">
          <Column gap="xs">
            <span className="truncate text-base font-medium md:text-sm">
              <HighlightedText text={link.title} search={search} />
            </span>
            <ResultSubtitle part={link.part} publishedAt={link.publishedAt} />
            <span className="text-sm leading-relaxed text-muted-foreground md:hidden">
              {link.description}
            </span>
            <ArticleAvailability
              publishedAt={link.publishedAt}
              className="md:hidden"
            />
          </Column>
        </div>
        <SelectedHint />
      </Row>
    </Command.Item>
  );
}

type ResultSubtitleProps = { part: number; publishedAt?: string };

function ResultSubtitle({ part, publishedAt }: ResultSubtitleProps) {
  return (
    <span className="truncate text-xs text-muted-foreground max-md:hidden">
      Part {part} ·{' '}
      {publishedAt !== undefined ? (
        <PublishedDate date={publishedAt} className="text-xs" />
      ) : (
        'Coming soon'
      )}
    </span>
  );
}

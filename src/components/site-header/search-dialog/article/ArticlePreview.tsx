import Image from 'next/image';

import { Column } from '@/components/shared/Column';
import { Row } from '@/components/shared/Row';
import type { ArticleLink } from '@/types/content.types';
import type { SearchPreviewProps } from '@/types/search.types';

import { OpenLink } from '../OpenLink.shared';
import { PreviewHeading } from '../PreviewHeading.shared';
import { ArticleAvailability } from './ArticleAvailability.shared';

type Props = SearchPreviewProps<ArticleLink>;

export function ArticlePreview({ group, link, onNavigate }: Props) {
  return (
    <Column gap="md">
      <div className="tactile-window rounded-xl">
        <Image
          src={link.illustration.src}
          alt={link.illustration.alt}
          sizes="28rem"
          className="h-auto w-full"
        />
      </div>
      <PreviewHeading
        eyebrow={group.title}
        title={link.title}
        description={link.description}
      />
      <Row gap="md" className="items-center justify-between">
        <ArticleAvailability publishedAt={link.publishedAt} />
        <OpenLink
          href={link.href}
          label="Open article"
          onNavigate={onNavigate}
        />
      </Row>
    </Column>
  );
}

import { Column } from '@/components/shared/Column';
import { Row } from '@/components/shared/Row';
import { TermPlate } from '@/components/shared/TermPlate';
import type { SearchPreviewProps } from '@/types/search.types';
import type { TermLink } from '@/types/vocabulary.types';

import { OpenLink } from '../OpenLink.shared';
import { PreviewHeading } from '../PreviewHeading.shared';

type Props = SearchPreviewProps<TermLink>;

export function TermPreview({ group, link, onNavigate }: Props) {
  return (
    <Column gap="md">
      <div className="overflow-hidden rounded-xl">
        <TermPlate href={link.plateHref} scene={link.scene} />
      </div>
      <PreviewHeading
        eyebrow={group.title}
        title={link.name}
        description={link.meaning}
      />
      <Row gap="md" className="justify-end">
        <OpenLink href={link.href} label="Open term" onNavigate={onNavigate} />
      </Row>
    </Column>
  );
}

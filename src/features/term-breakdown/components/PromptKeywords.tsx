import { Column } from '@/components/shared/Column';
import { CopyButton } from '@/components/shared/CopyButton';
import { Reveal } from '@/components/shared/Reveal';
import { Row } from '@/components/shared/Row';
import { copySources } from '@/data/analytics.events';
import { rewardKeywords } from '@/data/reward.keywords';
import type { RewardScene } from '@/types/vocabulary.types';

type Props = { scene: RewardScene; position: number };

export function PromptKeywords({ scene, position }: Props) {
  return (
    <Column
      gap="md"
      render={
        <Reveal part="section" position={position} render={<section />} />
      }
    >
      <Column gap="xs">
        <h2 className="text-2xl font-semibold">Key words</h2>
        <p className="text-muted-foreground">
          Words that appear to make a difference
        </p>
      </Column>
      <Row gap="md" wrap render={<ul />}>
        {rewardKeywords[scene].map(keyword => (
          <li key={keyword}>
            <CopyButton value={keyword} source={copySources.promptKeyword}>
              {keyword}
            </CopyButton>
          </li>
        ))}
      </Row>
    </Column>
  );
}

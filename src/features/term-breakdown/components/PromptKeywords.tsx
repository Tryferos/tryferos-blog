import { Column } from '@/components/shared/Column';
import { CopyButton } from '@/components/shared/CopyButton';
import { Row } from '@/components/shared/Row';
import { rewardKeywords } from '@/data/reward.prompts';
import type { RewardScene } from '@/types/vocabulary.types';

type Props = { scene: RewardScene };

export function PromptKeywords({ scene }: Props) {
  return (
    <Column gap="md" render={<section />}>
      <Column gap="xs">
        <h2 className="text-2xl font-semibold">Key words</h2>
        <p className="text-muted-foreground">
          Words that appear to make a difference
        </p>
      </Column>
      <Row gap="md" wrap render={<ul />}>
        {rewardKeywords[scene].map(keyword => (
          <li key={keyword}>
            <CopyButton value={keyword}>{keyword}</CopyButton>
          </li>
        ))}
      </Row>
    </Column>
  );
}

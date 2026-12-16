import { Column } from '@/components/shared/Column';
import { Grid } from '@/components/shared/Grid';
import { rewardKeywords } from '@/data/reward.prompts';
import type { RewardScene } from '@/types/vocabulary.types';

type Props = { scene: RewardScene };

export function PromptKeywords({ scene }: Props) {
  return (
    <Column gap="md" render={<section />}>
      <h2 className="text-2xl font-semibold">Key words</h2>
      <Grid gap="lg" render={<dl />} className="sm:grid-cols-2 lg:grid-cols-3">
        {rewardKeywords[scene].map(keyword => (
          <Column key={keyword.word} gap="xs">
            <dt className="font-semibold">{keyword.word}</dt>
            {keyword.instead !== undefined && (
              <dd className="text-sm text-muted-foreground">
                Instead of “{keyword.instead}”
              </dd>
            )}
            <dd className="text-prose">{keyword.effect}</dd>
          </Column>
        ))}
      </Grid>
    </Column>
  );
}

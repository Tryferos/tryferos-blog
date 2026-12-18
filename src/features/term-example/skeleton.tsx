import { Column } from '@/components/shared/Column';
import { Grid } from '@/components/shared/Grid';
import { PageMain } from '@/components/shared/PageMain';
import { Spacer } from '@/components/shared/Spacer';
import { Skeleton as Placeholder } from '@/components/ui/Skeleton';

const placeholderShots = [0, 1];

export function Skeleton() {
  return (
    <PageMain>
      <Placeholder className="h-5 w-64 max-w-full" />
      <Spacer size="lg" />
      <Column gap="md" className="max-w-2xl">
        <Placeholder className="h-10 w-64 max-w-full sm:h-12" />
        <Column gap="sm">
          <Placeholder className="h-5 w-full" />
          <Placeholder className="h-5 w-3/4" />
        </Column>
      </Column>
      <Spacer size="xl" />
      <Grid gap="xl" className="sm:grid-cols-2">
        {placeholderShots.map(index => (
          <div key={index}>
            <Placeholder className="h-4 w-32" />
            <Spacer size="sm" />
            <div className="aspect-4/5 w-full overflow-hidden rounded-xl border bg-background">
              <Placeholder className="size-full" />
            </div>
          </div>
        ))}
      </Grid>
    </PageMain>
  );
}

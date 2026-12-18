import { Column } from '@/components/shared/Column';
import { Grid } from '@/components/shared/Grid';
import { PageMain } from '@/components/shared/PageMain';
import { Row } from '@/components/shared/Row';
import { Spacer } from '@/components/shared/Spacer';
import { Skeleton } from '@/components/ui/Skeleton';

const placeholderPasses = [0, 1];
const placeholderControlCount = 4;
const placeholderControls = Array.from(
  { length: placeholderControlCount },
  (_, index) => index,
);

export function TermBreakdownSkeleton() {
  return (
    <PageMain>
      <Skeleton className="h-5 w-64 max-w-full" />
      <Spacer size="lg" />
      <Column gap="md" className="max-w-2xl">
        <Skeleton className="h-10 w-64 max-w-full sm:h-12" />
        <Column gap="sm">
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-3/4" />
        </Column>
      </Column>
      <Spacer size="xl" />
      <Column gap="2xl">
        <Column gap="md">
          <Row gap="md" className="flex-wrap items-center justify-between">
            <Skeleton className="h-8 w-32" />
            <Skeleton className="h-9 w-40" />
          </Row>
          <Grid gap="lg" className="items-start lg:grid-cols-2">
            {placeholderPasses.map(pass => (
              <Column key={pass} gap="sm">
                <div className="rounded-2xl border bg-card p-2">
                  <div className="aspect-5/3 w-full overflow-hidden rounded-lg">
                    <Skeleton className="size-full" />
                  </div>
                </div>
                <Row gap="sm">
                  {placeholderControls.map(control => (
                    <Skeleton key={control} className="size-9" />
                  ))}
                </Row>
              </Column>
            ))}
          </Grid>
        </Column>
        <Column gap="md">
          <Skeleton className="h-8 w-32" />
          <Grid gap="lg" className="items-start lg:grid-cols-2">
            {placeholderPasses.map(pass => (
              <Skeleton key={pass} className="h-40 w-full" />
            ))}
          </Grid>
        </Column>
      </Column>
    </PageMain>
  );
}

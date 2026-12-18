import { Column } from '@/components/shared/Column';
import { Grid } from '@/components/shared/Grid';
import { PageMain } from '@/components/shared/PageMain';
import { Row } from '@/components/shared/Row';
import { Spacer } from '@/components/shared/Spacer';
import { Skeleton } from '@/components/ui/Skeleton';

const placeholderTermCount = 6;
const placeholderTerms = Array.from(
  { length: placeholderTermCount },
  (_, index) => index,
);

export function VocabularySectionSkeleton() {
  return (
    <PageMain>
      <Skeleton className="h-5 w-52 max-w-full" />
      <Spacer size="lg" />
      <Grid gap="lg" className="items-start lg:grid-cols-2">
        <Column gap="md" className="min-w-0">
          <Skeleton className="h-10 w-64 max-w-full sm:h-12" />
          <Column gap="sm">
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-3/4" />
          </Column>
        </Column>
        <Skeleton className="aspect-16/10 w-full" />
      </Grid>
      <Spacer size="2xl" />
      <Row gap="md" className="items-center">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-px flex-1" />
      </Row>
      <Spacer size="sm" />
      <Skeleton className="h-6 w-full max-w-xl" />
      <Spacer size="lg" />
      <Grid gap="xl" className="sm:grid-cols-2 xl:grid-cols-3">
        {placeholderTerms.map(index => (
          <Column key={index} gap="sm">
            <div className="aspect-5/3 w-full overflow-hidden rounded-lg">
              <Skeleton className="size-full" />
            </div>
            <Skeleton className="h-7 w-40" />
            <Skeleton className="h-5 w-full" />
          </Column>
        ))}
      </Grid>
    </PageMain>
  );
}

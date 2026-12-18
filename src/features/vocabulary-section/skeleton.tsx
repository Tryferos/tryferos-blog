import { Column } from '@/components/shared/Column';
import { Grid } from '@/components/shared/Grid';
import { PageMain } from '@/components/shared/PageMain';
import { Spacer } from '@/components/shared/Spacer';
import { Skeleton } from '@/components/ui/Skeleton';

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
    </PageMain>
  );
}

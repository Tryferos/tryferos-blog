import { Column } from '@/components/shared/Column';
import { PageMain } from '@/components/shared/PageMain';
import { Row } from '@/components/shared/Row';
import { Separator } from '@/components/ui/Separator';
import { Skeleton } from '@/components/ui/Skeleton';

export function ArticleLoadingScreen() {
  return (
    <Column
      render={<PageMain aria-busy aria-label="Loading article" />}
      gap="xl"
    >
      <HeaderSkeleton />
      <Separator />
      <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between lg:gap-24">
        <BodySkeleton />
        <SidebarSkeleton />
      </div>
    </Column>
  );
}

function HeaderSkeleton() {
  return (
    <div>
      <Row gap="sm" className="h-5 items-center">
        <Skeleton animation="shimmer" className="h-3.5 w-16" />
        <Skeleton animation="shimmer" className="h-3.5 w-28" />
      </Row>
      <div className="mt-6 rounded-2xl bg-muted/40 px-6 pt-hero-title-tall pb-6 md:-mx-4 md:px-10 md:pb-8 lg:pt-hero-title xl:-mx-16">
        <Column gap="lg">
          <div className="pl-5">
            <Column gap="md">
              <Column gap="sm" className="max-w-2xl">
                <Skeleton
                  animation="shimmer"
                  className="h-8 w-full sm:h-10 lg:h-12"
                />
                <Skeleton
                  animation="shimmer"
                  className="h-8 w-2/3 sm:h-10 lg:h-12"
                />
              </Column>
              <Column gap="sm" className="max-w-xl">
                <Skeleton animation="shimmer" className="h-5 w-full" />
                <Skeleton animation="shimmer" className="h-5 w-3/4" />
              </Column>
            </Column>
          </div>
          <Row wrap gap="md" className="items-center justify-between">
            <Row gap="sm">
              <Skeleton animation="shimmer" shape="pill" className="h-8 w-28" />
              <Skeleton animation="shimmer" shape="pill" className="h-8 w-36" />
            </Row>
            <Skeleton animation="shimmer" className="h-6 w-32" />
          </Row>
        </Column>
      </div>
    </div>
  );
}

function BodySkeleton() {
  return (
    <Column gap="2xl" className="min-w-0 max-w-article flex-1">
      <Column gap="md">
        <Skeleton animation="shimmer" className="h-4 w-full" />
        <Skeleton animation="shimmer" className="h-4 w-full" />
        <Skeleton animation="shimmer" className="h-4 w-11/12" />
        <Skeleton animation="shimmer" className="h-4 w-2/3" />
      </Column>
      <Column gap="md">
        <Skeleton animation="shimmer" className="h-7 w-1/2" />
        <Skeleton animation="shimmer" className="h-4 w-full" />
        <Skeleton animation="shimmer" className="h-4 w-10/12" />
        <Skeleton animation="shimmer" className="h-4 w-full" />
        <Skeleton animation="shimmer" className="h-4 w-1/2" />
      </Column>
      <Column gap="md">
        <Skeleton animation="shimmer" className="h-7 w-2/5" />
        <Skeleton animation="shimmer" className="h-4 w-full" />
        <Skeleton animation="shimmer" className="h-4 w-full" />
        <Skeleton animation="shimmer" className="h-4 w-3/4" />
      </Column>
    </Column>
  );
}

function SidebarSkeleton() {
  return (
    <Column gap="lg" className="shrink-0 lg:w-58">
      <Column gap="md" className="max-lg:hidden">
        <Skeleton animation="shimmer" className="h-3 w-24" />
        <Skeleton animation="shimmer" className="h-3.5 w-40" />
        <Skeleton animation="shimmer" className="h-3.5 w-32" />
        <Skeleton animation="shimmer" className="h-3.5 w-44" />
        <Skeleton animation="shimmer" className="h-3.5 w-36" />
        <Skeleton animation="shimmer" className="h-3.5 w-28" />
      </Column>
      <Column gap="sm">
        <Skeleton animation="shimmer" className="h-3 w-24" />
        <Skeleton animation="shimmer" className="h-3 w-32" />
        <Skeleton animation="shimmer" className="h-5 w-full" />
        <Skeleton animation="shimmer" className="h-3 w-12" />
      </Column>
    </Column>
  );
}

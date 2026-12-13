import { Column } from '@/components/shared/Column';
import { Reveal } from '@/components/shared/Reveal';

import { TasteFigure } from './TasteFigure';

export function TasteComparison() {
  return (
    <Reveal
      part="section"
      position={1}
      render={<section />}
      aria-labelledby="taste-maxxing"
      className="mt-16 text-center text-balance"
    >
      <Column gap="sm" className="items-center">
        <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
          If code is becoming abundant and taste is becoming the
          differentiator...
        </p>
        <h2 id="taste-maxxing" className="text-xl font-semibold sm:text-2xl">
          Are we entering the era of{' '}
          <span className="whitespace-nowrap">taste maxxing?</span>
        </h2>
      </Column>
      <TasteFigure />
      <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-prose sm:text-base">
        Or has removing the barriers to execution simply revealed the value
        taste always had?
      </p>
    </Reveal>
  );
}

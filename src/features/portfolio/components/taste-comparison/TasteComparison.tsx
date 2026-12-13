import { Column } from '@/components/shared/Column';
import { Reveal } from '@/components/shared/Reveal';

import { TasteFigure } from './TasteFigure';

export function TasteComparison() {
  return (
    <Column
      render={<Reveal part="section" position={1} render={<section />} />}
      gap="md"
      aria-labelledby="taste-maxxing"
      className="text-center"
    >
      <h2
        id="taste-maxxing"
        className="text-xl font-semibold text-balance sm:text-2xl"
      >
        Are we entering the era of{' '}
        <span className="whitespace-nowrap">taste maxxing?</span>
      </h2>
      <TasteFigure />
    </Column>
  );
}

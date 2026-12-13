import { Reveal } from '@/components/shared/Reveal';

import { TasteFigure } from './TasteFigure';

export function TasteComparison() {
  return (
    <Reveal
      part="section"
      position={1}
      render={<section />}
      aria-labelledby="taste-maxxing"
      className="text-center text-balance"
    >
      <h2 id="taste-maxxing" className="text-xl font-semibold sm:text-2xl">
        Are we entering the era of{' '}
        <span className="whitespace-nowrap">taste maxxing?</span>
      </h2>
      <TasteFigure />
    </Reveal>
  );
}

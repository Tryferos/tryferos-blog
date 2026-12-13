import { Reveal } from '@/components/shared/Reveal';

import { SineSeparator } from './SineSeparator';
import { TasteFigure } from './TasteFigure';

export function TasteComparison() {
  return (
    <Reveal
      part="section"
      position={1}
      render={<section />}
      aria-labelledby="taste-maxxing"
      className="mt-28 text-center text-balance"
    >
      <div className="flex min-h-dvh flex-col">
        <SineSeparator />
        <div className="flex flex-1 flex-col justify-center">
          <h2 id="taste-maxxing" className="text-xl font-semibold sm:text-2xl">
            Are we entering the era of{' '}
            <span className="whitespace-nowrap">taste maxxing?</span>
          </h2>
          <TasteFigure />
        </div>
      </div>
      <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-prose sm:text-base">
        Or has removing the barriers to execution simply revealed the value
        taste always had?
      </p>
    </Reveal>
  );
}

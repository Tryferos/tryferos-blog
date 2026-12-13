import { useId } from 'react';

import { Column } from '@/components/shared/Column';
import { cn } from 'cn';

import { WaveLines } from './WaveLines';

type Props = { isLow?: boolean; highlight: string[] };

export function Tide({ isLow = false, highlight }: Props) {
  const id = useId();
  const sun = `${id}-sun`;
  const grain = `${id}-grain`;
  const ink = `${id}-ink`;
  const surface = `${id}-surface`;
  const tideLevel = isLow ? 'translate(0 90)' : undefined;
  const showTaste = highlight.includes('taste');
  const showExecution = highlight.includes('execution');
  const water = cn(
    'motion-safe:transition-opacity',
    showTaste ? 'opacity-5' : 'opacity-80',
  );

  return (
    <Column gap="sm">
      <svg viewBox="0 0 240 180" className="w-full">
        <defs>
          <clipPath id={sun}>
            <circle cx="120" cy="85" r="75" />
          </clipPath>
          <path
            id={surface}
            d="M0 48 C50 2 96 87 154 44 C187 19 202 20 240 43 V190 H0"
          />
          <filter id={grain}>
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.78"
              numOctaves="3"
            />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.42" intercept="0.51" />
            </feComponentTransfer>
            <feComposite in="SourceGraphic" operator="in" />
          </filter>
          <linearGradient id={ink}>
            <stop stopColor="currentColor" stopOpacity="0" />
            <stop offset="0.2" stopColor="currentColor" />
            <stop offset="0.8" stopColor="currentColor" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g clipPath={`url(#${sun})`}>
          <rect
            width="240"
            height="180"
            fill="var(--chart-1)"
            filter={`url(#${grain})`}
            className={cn(
              'motion-safe:transition-opacity',
              showExecution && 'opacity-10',
            )}
          />
          <use
            href={`#${surface}`}
            transform={tideLevel}
            fill="var(--background)"
            className={water}
          />
        </g>
        <g
          transform={tideLevel}
          fill="none"
          stroke={`url(#${ink})`}
          strokeWidth="1.25"
          className={water}
        >
          <use href={`#${surface}`} strokeWidth="1.8" />
          <WaveLines isLow={isLow} />
        </g>
      </svg>
      <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
        {isLow ? 'Now' : 'Then'}
      </p>
    </Column>
  );
}

import * as m from 'motion/react-m';
import { useId } from 'react';

import { distantSunArrival } from '@/data/motion.tokens';

const sunBands = [
  { y: 0, height: 118 },
  { y: 121, height: 13 },
  { y: 139, height: 11 },
  { y: 157, height: 9 },
  { y: 175, height: 7 },
  { y: 191, height: 9 },
];

const hazeRings = [
  { radius: 92, dash: '2 5' },
  { radius: 99, dash: '1 7' },
];

export function DistantSun() {
  const id = useId();
  const discId = `${id}-disc`;
  const roughId = `${id}-rough`;
  const hazeId = `${id}-haze`;

  return (
    <m.svg
      {...distantSunArrival}
      viewBox="0 0 200 200"
      aria-hidden
      className="pointer-events-none absolute -top-10 right-0 hidden size-72 text-ink-red mask-b-from-40% lg:block"
    >
      <defs>
        <clipPath id={discId}>
          <circle cx="100" cy="100" r="84" />
        </clipPath>
        <filter id={roughId}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="2"
            seed="4"
          />
          <feDisplacementMap in="SourceGraphic" scale="3" />
        </filter>
        <radialGradient id={hazeId}>
          <stop offset="40%" stopColor="currentColor" stopOpacity="0.3" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="100" fill={`url(#${hazeId})`} />
      <g filter={`url(#${roughId})`} fill="none" stroke="currentColor">
        {hazeRings.map(ring => (
          <circle
            key={ring.radius}
            cx="100"
            cy="100"
            r={ring.radius}
            strokeDasharray={ring.dash}
            strokeOpacity="0.4"
          />
        ))}
      </g>
      <g
        clipPath={`url(#${discId})`}
        filter={`url(#${roughId})`}
        fill="currentColor"
      >
        {sunBands.map(band => (
          <rect
            key={band.y}
            x="0"
            y={band.y}
            width="200"
            height={band.height}
          />
        ))}
      </g>
    </m.svg>
  );
}

import { useId } from 'react';

const wave = { width: 12, period: 24, path: 'M6 0 Q10.5 6 6 12 T6 24' };

export function SineWave() {
  const patternId = useId();

  return (
    <svg
      aria-hidden
      width={wave.width}
      className="min-h-0 flex-1 text-muted-foreground/40 mask-t-from-75% mask-b-from-75%"
    >
      <pattern
        id={patternId}
        width={wave.width}
        height={wave.period}
        patternUnits="userSpaceOnUse"
      >
        <path
          d={wave.path}
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinecap="round"
        />
      </pattern>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}

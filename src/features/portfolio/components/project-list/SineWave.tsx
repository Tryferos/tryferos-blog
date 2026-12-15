const handDrawnWave =
  'M12 2 C19 20 22 38 13 56 S2 88 10 108 S23 142 14 162 S1 196 9 214 S17 234 12 238';

export function SineWave() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 240"
      preserveAspectRatio="none"
      className="w-6 min-h-0 flex-1 overflow-visible text-ink-red/40 mask-t-from-80% mask-b-from-80%"
    >
      <path
        d={handDrawnWave}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

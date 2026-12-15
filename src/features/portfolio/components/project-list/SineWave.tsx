const handDrawnWave =
  'M20 2 C32 8 36 18 21 26 S4 40 18 50 S37 66 22 74 S2 88 17 98 S35 112 23 122 S5 136 19 146 S38 160 21 170 S3 184 18 194 S34 208 22 218 S12 234 20 238';

export function SineWave() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 40 240"
      preserveAspectRatio="none"
      className="w-10 min-h-0 flex-1 overflow-visible text-primary/40 mask-t-from-80% mask-b-from-80%"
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

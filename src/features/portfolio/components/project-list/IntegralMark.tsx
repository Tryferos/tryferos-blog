import { Column } from '@/components/shared/Column';

const hookStroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
} as const;

const handDrawnWave =
  'M12 0 C12 12 20 16 20 28 S4 44 4 58 S20 76 19 90 S5 106 5 120 S20 136 20 150 S4 168 5 182 S19 198 19 212 S12 232 12 240';

export function IntegralMark() {
  return (
    <Column aria-hidden className="min-h-0 w-6 flex-1 items-center">
      <svg
        viewBox="0 0 24 24"
        className="size-6 shrink-0 text-primary opacity-40"
      >
        <path
          d="M19 6 C19 2.5 15.5 1 13.5 2.5 C12 3.8 12 10 12 24"
          {...hookStroke}
        />
        <circle cx="19" cy="6.5" r="2" fill="currentColor" />
      </svg>
      <svg
        viewBox="0 0 24 240"
        preserveAspectRatio="none"
        className="min-h-0 w-6 flex-1 text-primary opacity-40"
      >
        <path
          d={handDrawnWave}
          vectorEffect="non-scaling-stroke"
          {...hookStroke}
        />
      </svg>
      <svg
        viewBox="0 0 24 24"
        className="size-6 shrink-0 text-primary opacity-40"
      >
        <path
          d="M12 0 C12 14 12 20.2 10.5 21.5 C8.5 23 5 21.5 5 18"
          {...hookStroke}
        />
        <circle cx="5" cy="17.5" r="2" fill="currentColor" />
      </svg>
    </Column>
  );
}

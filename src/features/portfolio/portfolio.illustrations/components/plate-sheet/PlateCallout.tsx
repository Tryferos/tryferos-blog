import { plateGeometry } from '../../data/plate.geometry';
import type { PlateCalloutSpec } from '../../types/plate.types';

type Props = PlateCalloutSpec;

export function PlateCallout({ label, from, to }: Props) {
  const isLabelLeft = from.x < to.x;
  const gap = isLabelLeft
    ? plateGeometry.leaderLabelGap
    : -plateGeometry.leaderLabelGap;
  const startX = from.x + gap;
  const startY = from.y - plateGeometry.leaderBaselineLift;
  const bendX = startX + (to.x - startX) * plateGeometry.leaderBendMidpoint;
  const bendY = startY + (to.y - startY) * plateGeometry.leaderBendRatio;
  const leader = ['M', startX, startY, 'Q', bendX, bendY, to.x, to.y].join(' ');

  return (
    <g>
      <path d={leader} fill="none" strokeWidth="0.5" />
      <text
        x={from.x}
        y={from.y}
        textAnchor={isLabelLeft ? 'end' : 'start'}
        stroke="none"
        fill="currentColor"
        fontSize="10"
        className="font-serif"
      >
        {label}
      </text>
    </g>
  );
}

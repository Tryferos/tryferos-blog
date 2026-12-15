import { plateGeometry } from '../../data/plate.geometry';
import type { PlatePoint } from '../../types/plate.types';

type Props = { position: PlatePoint; figure: string; title: string };

export function PlateCaption({ position, figure, title }: Props) {
  return (
    <g
      stroke="none"
      fill="currentColor"
      textAnchor="middle"
      className="font-serif"
    >
      <text x={position.x} y={position.y} fontSize="12" fontStyle="italic">
        {figure}
      </text>
      <text
        x={position.x}
        y={position.y + plateGeometry.captionTitleOffset}
        fontSize="6"
        letterSpacing="1.5"
      >
        {title}
      </text>
    </g>
  );
}

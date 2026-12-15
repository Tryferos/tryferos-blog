import { isoStroke } from '../../data/isometric.config';
import { pointsOf } from '../../lib/isometric';
import type { IsoPoint } from '../../types/isometric.types';

type Props = { points: readonly IsoPoint[]; isDashed?: boolean };

export function IsoLine({ points, isDashed = false }: Props) {
  return (
    <polyline
      points={pointsOf(points)}
      strokeDasharray={isDashed ? isoStroke.dash : undefined}
      vectorEffect={isoStroke.vectorEffect}
      className="fill-none"
    />
  );
}

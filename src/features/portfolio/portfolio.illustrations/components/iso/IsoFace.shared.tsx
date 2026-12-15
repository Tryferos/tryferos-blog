import { isoStroke } from '../../data/isometric.config';
import { pointsOf } from '../../lib/isometric';
import type { IsoPoint } from '../../types/isometric.types';

type Props = { points: readonly IsoPoint[] };

export function IsoFace({ points }: Props) {
  return (
    <polygon
      points={pointsOf(points)}
      vectorEffect={isoStroke.vectorEffect}
      className="fill-background"
    />
  );
}

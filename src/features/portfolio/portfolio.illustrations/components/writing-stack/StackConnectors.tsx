import { IsoLine } from '../iso/IsoLine.shared';
import { isoArrow } from '../../data/isometric.config';
import { writingStack as stack } from '../../data/writing-stack.geometry';
import { arrowhead, isoPoint, midway } from '../../lib/isometric';

type Props = { from: number; to: number };

export function StackConnectors({ from, to }: Props) {
  const { width, depth } = stack.plate;
  const corners = [
    isoPoint(0, 0, 0),
    isoPoint(width, 0, 0),
    isoPoint(width, depth, 0),
    isoPoint(0, depth, 0),
  ];
  const arrowZ = midway(from, to - isoArrow.length);
  return (
    <g>
      {corners.map(({ x, y }) => (
        <IsoLine
          key={`${String(x)}:${String(y)}`}
          points={[isoPoint(x, y, from), isoPoint(x, y, to)]}
          isDashed
        />
      ))}
      <IsoLine
        points={arrowhead(
          isoPoint(width, depth, arrowZ),
          isoPoint(0, 0, isoArrow.length),
          isoPoint(isoArrow.spread, -isoArrow.spread, 0),
        )}
      />
    </g>
  );
}

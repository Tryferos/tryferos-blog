import { IsoLine } from '../iso/IsoLine.shared';
import { isoArrow } from '../../data/isometric.config';
import { writingStack as stack } from '../../data/writing-stack.geometry';
import { arrowhead, isoPoint } from '../../lib/isometric';

export function StackDimension() {
  const { y, gap, extension, top } = stack.dimension;
  const bottomEnd = isoPoint(0, y, 0);
  const topEnd = isoPoint(0, y, top);
  const spread = isoPoint(0, isoArrow.spread, 0);
  return (
    <g>
      {[0, top].map(z => (
        <IsoLine
          key={z}
          points={[
            isoPoint(0, stack.plate.depth + gap, z),
            isoPoint(0, extension, z),
          ]}
        />
      ))}
      <IsoLine points={[bottomEnd, topEnd]} />
      <IsoLine
        points={arrowhead(bottomEnd, isoPoint(0, 0, isoArrow.length), spread)}
      />
      <IsoLine
        points={arrowhead(topEnd, isoPoint(0, 0, -isoArrow.length), spread)}
      />
    </g>
  );
}

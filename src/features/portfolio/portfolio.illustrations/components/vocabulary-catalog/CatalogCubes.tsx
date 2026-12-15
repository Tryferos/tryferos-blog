import { IsoBox } from '../iso/IsoBox.shared';
import { IsoLine } from '../iso/IsoLine.shared';
import { isoArrow } from '../../data/isometric.config';
import { vocabularyCatalog as catalog } from '../../data/vocabulary-catalog.geometry';
import { arrowhead, isoPoint, midway, offset } from '../../lib/isometric';

export function CatalogCubes() {
  const { cubes, cubeSize, missingCube } = catalog;
  const size = isoPoint(cubeSize, cubeSize, cubeSize);
  const slot = isoPoint(missingCube.x, missingCube.y, 0);
  const lifted = isoPoint(missingCube.x, missingCube.y, missingCube.lift);
  const slotCorners = [
    isoPoint(0, cubeSize, 0),
    isoPoint(cubeSize, cubeSize, 0),
    isoPoint(cubeSize, 0, 0),
  ];
  const arrowZ = midway(cubeSize, missingCube.lift - isoArrow.length);
  return (
    <g>
      {cubes.map(cube => (
        <IsoBox
          key={`${String(cube.x)}:${String(cube.y)}`}
          origin={isoPoint(cube.x, cube.y, 0)}
          size={size}
        />
      ))}
      <IsoLine
        points={slotCorners.map(corner => offset(slot, corner))}
        isDashed
      />
      {slotCorners.map(corner => (
        <IsoLine
          key={`${String(corner.x)}:${String(corner.y)}`}
          points={[offset(slot, corner), offset(lifted, corner)]}
          isDashed
        />
      ))}
      <IsoLine
        points={arrowhead(
          offset(slot, isoPoint(cubeSize, cubeSize, arrowZ)),
          isoPoint(0, 0, isoArrow.length),
          isoPoint(isoArrow.spread, -isoArrow.spread, 0),
        )}
      />
      <IsoBox origin={lifted} size={size} hasHiddenEdges />
    </g>
  );
}

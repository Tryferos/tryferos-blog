import type { ReactNode } from 'react';

import { IsoFace } from './IsoFace.shared';
import { IsoLine } from './IsoLine.shared';
import { boxFaces } from '../../lib/isometric';
import type { IsoPoint } from '../../types/isometric.types';

type Props = {
  origin: IsoPoint;
  size: IsoPoint;
  hasHiddenEdges?: boolean;
  children?: ReactNode;
};

export function IsoBox({
  origin,
  size,
  hasHiddenEdges = false,
  children,
}: Props) {
  const faces = boxFaces(origin, size);
  return (
    <g>
      <IsoFace points={faces.front} />
      <IsoFace points={faces.side} />
      <IsoFace points={faces.top} />
      {children}
      {hasHiddenEdges && <IsoLine points={faces.hidden} isDashed />}
    </g>
  );
}

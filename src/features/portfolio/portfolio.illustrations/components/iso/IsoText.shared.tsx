import type { ReactNode } from 'react';

import { planeMatrix } from '../../lib/isometric';
import type { IsoPlane, IsoPoint } from '../../types/isometric.types';

type Props = {
  plane: IsoPlane;
  at: IsoPoint;
  size: number;
  children: ReactNode;
};

export function IsoText({ plane, at, size, children }: Props) {
  return (
    <text
      transform={planeMatrix(plane, at)}
      fontSize={size}
      className="fill-current stroke-none font-mono tracking-widest"
    >
      {children}
    </text>
  );
}

import { useId } from 'react';

import { isoGrid } from '../../data/isometric.config';
import { floorGrid, project } from '../../lib/isometric';
import type { IsoPoint } from '../../types/isometric.types';

type Props = { from: number; to: number; center: IsoPoint; radius: number };

export function IsoDotGrid({ from, to, center, radius }: Props) {
  const gradientId = `${useId().replaceAll(/[^\w-]/g, '')}-fade`;
  const middle = project(center);
  return (
    <g fill={`url(#${gradientId})`} className="stroke-none">
      <defs>
        <radialGradient
          id={gradientId}
          gradientUnits="userSpaceOnUse"
          cx={middle.x}
          cy={middle.y}
          r={radius}
        >
          <stop offset="0" stopColor="currentColor" stopOpacity="0.6" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
      </defs>
      {floorGrid(from, to, isoGrid.step).map(point => {
        const { x, y } = project(point);
        return (
          <circle
            key={`${String(point.x)}:${String(point.y)}`}
            cx={x}
            cy={y}
            r={isoGrid.dotRadius}
          />
        );
      })}
    </g>
  );
}

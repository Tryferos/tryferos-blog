import type { ReactNode } from 'react';

import { plateGeometry } from '../../data/plate.geometry';
import type { PlateCalloutSpec, PlatePoint } from '../../types/plate.types';
import { PlateCallout } from './PlateCallout';
import { PlateCaption } from './PlateCaption';

type Props = {
  viewBox: string;
  hatchId: string;
  callouts: PlateCalloutSpec[];
  caption: PlatePoint;
  figure: string;
  title: string;
  children: ReactNode;
};

export function PlateSheet({
  viewBox,
  hatchId,
  callouts,
  caption,
  figure,
  title,
  children,
}: Props) {
  return (
    <svg
      viewBox={viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth="0.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-auto w-full"
    >
      <defs>
        <pattern
          id={hatchId}
          width={plateGeometry.hatchSpacing}
          height={plateGeometry.hatchSpacing}
          patternUnits="userSpaceOnUse"
          patternTransform={plateGeometry.hatchAngle}
        >
          <line
            x1="0"
            y1="0"
            x2="0"
            y2={plateGeometry.hatchSpacing}
            strokeWidth="0.5"
          />
        </pattern>
      </defs>
      {children}
      {callouts.map(callout => (
        <PlateCallout key={callout.label} {...callout} />
      ))}
      <PlateCaption position={caption} figure={figure} title={title} />
    </svg>
  );
}

import type { ReactNode } from 'react';

import { StackConnectors } from './StackConnectors';
import { IsoBox } from '../iso/IsoBox.shared';
import { IsoLine } from '../iso/IsoLine.shared';
import { IsoText } from '../iso/IsoText.shared';
import { isoPlanes } from '../../data/isometric.config';
import { writingStack as stack } from '../../data/writing-stack.geometry';
import { isoPoint, midway } from '../../lib/isometric';
import type { WritingStackLayer } from '../../types/writing-stack.types';

type Props = {
  layer: WritingStackLayer;
  below: WritingStackLayer | undefined;
  children: ReactNode;
};

export function StackLayer({ layer, below, children }: Props) {
  const { width, depth, thickness } = stack.plate;
  const { leader } = stack;
  const labelZ = midway(layer.level, layer.level + thickness);
  return (
    <g>
      {below && (
        <StackConnectors from={below.level + thickness} to={layer.level} />
      )}
      <IsoBox
        origin={isoPoint(0, 0, layer.level)}
        size={isoPoint(width, depth, thickness)}
        hasHiddenEdges
      >
        {children}
      </IsoBox>
      <IsoLine
        points={[
          isoPoint(leader.from, 0, labelZ),
          isoPoint(leader.to, 0, labelZ),
        ]}
      />
      <IsoText
        plane={isoPlanes.front}
        at={isoPoint(leader.textX, 0, labelZ - leader.textDrop)}
        size={leader.fontSize}
      >
        {layer.label}
      </IsoText>
    </g>
  );
}

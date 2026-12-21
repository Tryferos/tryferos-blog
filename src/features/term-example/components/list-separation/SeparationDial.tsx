'use client';

import { Fragment } from 'react';

import { Dial } from '@/components/ui/Dial';
import type { ListSeparation } from '@/types/vocabulary.types';

import { separationDialLabels } from '../../data/separation-dial';
import { playDialTicks } from '../../lib/dial';

type Props = {
  separations: ListSeparation[];
  activeIndex: number;
  onSelect: (index: number) => void;
};

export function SeparationDial({ separations, activeIndex, onSelect }: Props) {
  return (
    <Dial
      aria-label="List separation"
      labels={separations.map(separation => separationDialLabels[separation])}
      value={activeIndex}
      onValueChange={index => {
        onSelect(index);
      }}
      onTick={playDialTicks}
    >
      {separations.map((separation, index) => (
        <Fragment key={separation}>
          <Dial.Tick value={separation} index={index} />
          <Dial.Label value={separation} index={index}>
            {separationDialLabels[separation]}
          </Dial.Label>
        </Fragment>
      ))}
      <Dial.Well>
        <Dial.Knob>
          <Dial.Indicator />
        </Dial.Knob>
      </Dial.Well>
    </Dial>
  );
}

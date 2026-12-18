'use client';

import { Fragment } from 'react';

import { Dial } from '@/components/ui/Dial';
import type { UiStyle } from '@/types/vocabulary.types';

import { dialLabels } from '../../data/style-dial';
import { playDialTicks } from '../../lib/dial';

type Props = {
  styles: UiStyle[];
  activeIndex: number;
  onSelect: (index: number) => void;
};

export function StyleDial({ styles, activeIndex, onSelect }: Props) {
  const labels = styles.map(style => dialLabels[style]);

  return (
    <Dial
      aria-label="UI style"
      labels={labels}
      value={activeIndex}
      onValueChange={index => {
        onSelect(index);
      }}
      onTick={playDialTicks}
    >
      {styles.map((style, index) => (
        <Fragment key={style}>
          <Dial.Tick value={style} index={index} />
          <Dial.Label value={style} index={index}>
            {dialLabels[style]}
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

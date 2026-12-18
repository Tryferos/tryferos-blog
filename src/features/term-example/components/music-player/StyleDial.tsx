'use client';

import { createParts } from '@ui-sdk/react/primitive';
import { Fragment } from 'react';

import type { UiStyle } from '@/types/vocabulary.types';

import { dialLabels } from '../../data/style-dial';
import { styleDial } from '../../lib/style-dial.primitive';

const Dial = createParts(styleDial, {
  root: 'div',
  tick: 'span',
  label: 'span',
  well: 'div',
  knob: 'div',
  indicator: 'span',
});

type Props = {
  styles: UiStyle[];
  activeIndex: number;
  onSelect: (index: number) => void;
};

export function StyleDial({ styles, activeIndex, onSelect }: Props) {
  const labels = styles.map(style => dialLabels[style]);

  return (
    <Dial.Root
      aria-label="UI style"
      labels={labels}
      value={activeIndex}
      onValueChange={index => {
        onSelect(index);
      }}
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
    </Dial.Root>
  );
}

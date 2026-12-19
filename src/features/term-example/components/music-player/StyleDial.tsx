'use client';

import { Fragment } from 'react';

import { Dial } from '@/components/ui/Dial';
import { analyticsEvents, styleSwitchMethods } from '@/data/analytics.events';
import { track } from '@/lib/analytics';
import type { UiStyle } from '@/types/vocabulary.types';

import { dialLabels } from '../../data/style-dial';
import { playDialTicks } from '../../lib/dial';

const methodsByReason = {
  drag: styleSwitchMethods.drag,
  'item-press': styleSwitchMethods.click,
  keyboard: styleSwitchMethods.keyboard,
};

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
      onValueCommit={(index, { reason, from, steps }) => {
        const fromStyle = styles[from];
        const toStyle = styles[index];
        const isStyleMissing = fromStyle === undefined || toStyle === undefined;
        if (isStyleMissing) return;
        track(analyticsEvents.uiStyleSwitched, {
          from_style: fromStyle,
          to_style: toStyle,
          method: methodsByReason[reason],
          steps,
        });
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

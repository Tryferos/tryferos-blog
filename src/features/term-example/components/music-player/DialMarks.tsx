import { Fragment } from 'react';
import type { CSSProperties } from 'react';

import type { UiStyle } from '@/types/vocabulary.types';

import { dialLabels } from '../../data/style-dial';

type Props = {
  styles: UiStyle[];
  activeIndex: number;
  angleOf: (index: number) => number;
};

export function DialMarks({ styles, activeIndex, angleOf }: Props) {
  return styles.map((style, index) => {
    const isActive = index === activeIndex;
    const markStyle: CSSProperties & Record<'--dial-angle', string> = {
      '--dial-angle': `${String(angleOf(index))}deg`,
    };
    return (
      <Fragment key={style}>
        <span
          data-part="dial-tick"
          data-active={isActive || undefined}
          style={markStyle}
        />
        <span
          data-part="dial-label"
          data-index={index}
          data-active={isActive || undefined}
          style={markStyle}
        >
          {dialLabels[style]}
        </span>
      </Fragment>
    );
  });
}

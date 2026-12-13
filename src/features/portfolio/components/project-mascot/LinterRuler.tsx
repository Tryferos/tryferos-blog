import * as m from 'motion/react-m';

import { mascotMoods } from '../../data/project-mascot.config';
import {
  mascotGeometry,
  mascotPoses,
} from '../../data/project-mascot.geometry';
import { mascotMotion } from '@/data/motion.tokens';
import type { MascotPartProps } from '../../types/project-mascot.types';

type Props = MascotPartProps;

export function LinterRuler({ mood }: Props) {
  const isActive = mood !== mascotMoods.idle;

  return (
    <g className="fill-mascot-linter">
      {mascotGeometry.rulerTicks.map((tick, index) => (
        <m.rect
          key={tick.x}
          x={tick.x}
          y={mascotGeometry.rulerBaseY - tick.height}
          width={mascotGeometry.rulerTickWidth}
          height={tick.height}
          rx={mascotGeometry.rulerTickRadius}
          initial={false}
          animate={{ scaleY: isActive ? mascotPoses.tickStretch : 1 }}
          transition={{
            ...mascotMotion.spring,
            delay: isActive ? index * mascotMotion.tickStaggerSeconds : 0,
          }}
          className="origin-bottom transform-fill"
        />
      ))}
    </g>
  );
}

import * as m from 'motion/react-m';

import { mascotMoods } from '../../data/project-mascot.config';
import {
  mascotGeometry,
  mascotPoses,
} from '../../data/project-mascot.geometry';
import { mascotMotion } from '@/data/motion.tokens';
import type { MascotPartProps } from '../../types/project-mascot.types';

const { knob } = mascotPoses;
const knobX = {
  idle: 0,
  interested: knob.reach,
  excited: [knob.reach, knob.click, knob.settle, 0],
};

type Props = MascotPartProps;

export function CodebaseKnob({ mood }: Props) {
  const isExcited = mood === mascotMoods.excited;

  return (
    <m.path
      d={mascotGeometry.knob}
      initial={false}
      animate={{ x: knobX[mood] }}
      transition={isExcited ? mascotMotion.burst : mascotMotion.spring}
      className="fill-mascot-codebase"
    />
  );
}

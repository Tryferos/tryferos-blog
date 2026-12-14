import * as m from 'motion/react-m';

import { mascotMoods } from '../../data/project-mascot.config';
import {
  mascotGeometry,
  mascotPoses,
} from '../../data/project-mascot.geometry';
import { mascotMotion } from '@/data/motion.tokens';
import type { MascotPartProps } from '../../types/project-mascot.types';

const { tail } = mascotPoses;
const tailRotate = {
  idle: 0,
  interested: tail.lean,
  excited: [tail.lean, tail.wag, tail.back, 0],
};

type Props = MascotPartProps;

export function VocabularyTail({ mood }: Props) {
  const isExcited = mood === mascotMoods.excited;

  return (
    <m.path
      d={mascotGeometry.speechTail}
      initial={false}
      animate={{ rotate: tailRotate[mood] }}
      transition={isExcited ? mascotMotion.burst : mascotMotion.spring}
      className="origin-top-right fill-mascot-vocabulary transform-fill"
    />
  );
}

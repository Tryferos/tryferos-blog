import * as m from 'motion/react-m';

import { mascotMoods } from '../../data/project-mascot.config';
import { mascotGeometry } from '../../data/project-mascot.geometry';
import { mascotMotion } from '@/data/motion.tokens';
import type { MascotPartProps } from '../../types/project-mascot.types';

type Props = MascotPartProps;

export function VocabularyTail({ mood }: Props) {
  const isRestful = mood === mascotMoods.idle;

  return (
    <m.path
      d={mascotGeometry.speechTail}
      initial={false}
      animate={{ rotate: isRestful ? 0 : mascotMotion.tailWagDegrees }}
      transition={mascotMotion.spring}
      className="origin-top-right fill-mascot-vocabulary transform-fill"
    />
  );
}

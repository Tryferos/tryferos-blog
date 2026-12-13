import * as m from 'motion/react-m';

import { mascotMoods } from '../../data/project-mascot.config';
import { mascotGeometry } from '../../data/project-mascot.geometry';
import { mascotMotion } from '@/data/motion.tokens';
import type { MascotPartProps } from '../../types/project-mascot.types';

type Props = MascotPartProps;

export function VocabularyRibbon({ mood }: Props) {
  const isRestful = mood === mascotMoods.idle;

  return (
    <m.path
      d={mascotGeometry.ribbon}
      initial={false}
      animate={{ rotate: isRestful ? 0 : mascotMotion.ribbonSwayDegrees }}
      transition={mascotMotion.spring}
      className="origin-top fill-mascot-pin transform-fill"
    />
  );
}

import * as m from 'motion/react-m';

import { mascotMoods } from '../../data/project-mascot.config';
import {
  mascotGeometry,
  mascotPoses,
} from '../../data/project-mascot.geometry';
import { mascotMotion } from '@/data/motion.tokens';
import type { MascotPartProps } from '../../types/project-mascot.types';

const { handle } = mascotPoses;
const handleY = {
  idle: 0,
  interested: handle.lift,
  excited: [handle.lift, handle.yank, handle.drop, 0],
};

type Props = MascotPartProps;

export function TravelHandle({ mood }: Props) {
  const isExcited = mood === mascotMoods.excited;

  return (
    <m.path
      d={mascotGeometry.handle}
      fill="none"
      strokeWidth={mascotGeometry.handleWidth}
      strokeLinecap="round"
      initial={false}
      animate={{ y: handleY[mood] }}
      transition={isExcited ? mascotMotion.burst : mascotMotion.spring}
      className="stroke-mascot-travel"
    />
  );
}

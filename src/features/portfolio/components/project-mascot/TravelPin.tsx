import * as m from 'motion/react-m';

import { mascotMoods } from '../../data/project-mascot.config';
import { mascotGeometry } from '../../data/project-mascot.geometry';
import { mascotMotion } from '@/data/motion.tokens';
import type { MascotPartProps } from '../../types/project-mascot.types';

type Props = MascotPartProps;

export function TravelPin({ mood }: Props) {
  const isExcited = mood === mascotMoods.excited;
  const isInterested = mood === mascotMoods.interested;
  const { pinLift } = mascotMotion;
  const lift = isInterested ? pinLift.interested : 0;

  return (
    <m.g
      initial={false}
      animate={{ y: isExcited ? [lift, pinLift.hop, 0] : lift }}
      transition={isExcited ? mascotMotion.hop : mascotMotion.spring}
    >
      <path d={mascotGeometry.pin} className="fill-mascot-pin" />
      <circle {...mascotGeometry.pinHole} className="fill-white" />
    </m.g>
  );
}

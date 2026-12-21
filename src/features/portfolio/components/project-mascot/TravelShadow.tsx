import * as m from 'motion/react-m';

import { pinShadow } from '../../data/project-mascot.geometry';
import { shadowScale } from '../../data/project-mascot.poses';
import { poseTarget } from '../../lib/project-mascot-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { MascotPartProps } from '../../types/project-mascot.types';

type Props = MascotPartProps;

export function TravelShadow({ mood }: Props) {
  const isStill = useReducedMotion();

  return (
    <m.ellipse
      {...pinShadow}
      initial={false}
      animate={poseTarget({ scaleX: shadowScale[mood] }, isStill)}
      className="fill-foreground/20"
    />
  );
}

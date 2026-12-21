import * as m from 'motion/react-m';

import { ribbonPath } from '../../data/project-mascot.geometry';
import { ribbonSwing } from '../../data/project-mascot.poses';
import { poseTarget } from '../../lib/project-mascot-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { MascotPartProps } from '../../types/project-mascot.types';

const ribbonOrigin = { originY: 0 };

type Props = MascotPartProps;

export function VocabularyRibbon({ mood }: Props) {
  const isStill = useReducedMotion();

  return (
    <m.path
      d={ribbonPath}
      initial={ribbonOrigin}
      animate={poseTarget({ rotate: ribbonSwing[mood] }, isStill)}
      className="fill-ink-red"
    />
  );
}

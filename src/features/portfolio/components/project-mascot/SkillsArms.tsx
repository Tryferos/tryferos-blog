import * as m from 'motion/react-m';

import { armWidth } from '../../data/project-mascot.geometry';
import { octopusArms } from '../../data/project-mascot.poses';
import { poseTarget } from '../../lib/project-mascot-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { MascotPartProps } from '../../types/project-mascot.types';

const layers = ['stroke-mascot-skills', 'stroke-mascot-ink/14'];

type Props = MascotPartProps;

export function SkillsArms({ mood }: Props) {
  const isStill = useReducedMotion();

  return (
    <g fill="none" strokeWidth={armWidth} strokeLinecap="round">
      {octopusArms.map(({ name, poses }) =>
        layers.map(layer => (
          <m.path
            key={name + layer}
            initial={{ d: poses[mood].rest }}
            animate={poseTarget({ d: poses[mood] }, isStill)}
            className={layer}
          />
        )),
      )}
    </g>
  );
}

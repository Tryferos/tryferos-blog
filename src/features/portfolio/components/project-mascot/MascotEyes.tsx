import * as m from 'motion/react-m';

import { mascotMoods } from '../../data/project-mascot.config';
import {
  mascotGeometry,
  mascotPoses,
} from '../../data/project-mascot.geometry';
import { eyeCenters, happyEyePath } from '../../lib/project-mascot-eyes';
import { heartBlink, mascotMotion } from '@/data/motion.tokens';
import type {
  MascotMood,
  ProjectMascot as ProjectMascotKind,
} from '../../types/project-mascot.types';

type Props = { kind: ProjectMascotKind; mood: MascotMood; blinkDelay: number };

export function MascotEyes({ kind, mood, blinkDelay }: Props) {
  const isExcited = mood === mascotMoods.excited;
  const pose = mascotPoses.eyes[kind][mood];
  const scales = [pose.left, pose.right];
  const swap = { ...mascotMotion.spring, opacity: mascotMotion.swap };

  return (
    <g className="fill-mascot-ink stroke-mascot-ink">
      <m.g
        initial={false}
        animate={{ opacity: isExcited ? 0 : 1, x: pose.x, y: pose.y }}
        transition={swap}
      >
        {eyeCenters.map((x, index) => (
          <m.g
            key={x}
            initial={false}
            animate={{ scaleY: scales[index] }}
            transition={mascotMotion.spring}
            className="origin-center transform-fill"
          >
            <m.ellipse
              cx={x}
              cy={mascotGeometry.eyeY}
              rx={mascotGeometry.eyeRadiusX}
              ry={mascotGeometry.eyeRadiusY}
              stroke="none"
              animate={{ scaleY: heartBlink.scaleY }}
              transition={{ ...heartBlink.transition, delay: blinkDelay }}
              className="origin-center transform-fill"
            />
          </m.g>
        ))}
      </m.g>
      <m.g
        initial={false}
        animate={{ opacity: isExcited ? 1 : 0 }}
        transition={mascotMotion.swap}
      >
        {eyeCenters.map(x => (
          <path
            key={x}
            d={happyEyePath(x)}
            fill="none"
            strokeWidth={mascotGeometry.strokeWidth}
            strokeLinecap="round"
          />
        ))}
      </m.g>
    </g>
  );
}

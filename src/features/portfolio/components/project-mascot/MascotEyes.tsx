import * as m from 'motion/react-m';

import { mascotMoods } from '../../data/project-mascot.config';
import {
  mascotGeometry,
  mascotPoses,
} from '../../data/project-mascot.geometry';
import { eyeCenters, happyEyePath } from '../../lib/project-mascot-eyes';
import { heartBlink, mascotMotion } from '@/data/motion.tokens';
import type { MascotMood } from '../../types/project-mascot.types';

type Props = { mood: MascotMood; blinkDelay: number; isSquinting: boolean };

export function MascotEyes({ mood, blinkDelay, isSquinting }: Props) {
  const isExcited = mood === mascotMoods.excited;
  const isInterested = mood === mascotMoods.interested;
  const { eyeOpen } = mascotPoses;
  const glance = isInterested ? mascotMotion.glance : { x: 0, y: 0 };
  const swap = { ...mascotMotion.spring, opacity: mascotMotion.swap };

  return (
    <g className="fill-mascot-ink stroke-mascot-ink">
      <m.g
        initial={false}
        animate={{ opacity: isExcited ? 0 : 1, ...glance }}
        transition={swap}
      >
        {eyeCenters.map((x, index) => {
          const isSquintEye = isSquinting && index === 1;
          const interestedScale = isSquintEye
            ? eyeOpen.squint
            : eyeOpen.interested;
          const open = isInterested ? interestedScale : eyeOpen.rest;

          return (
            <m.g
              key={x}
              initial={false}
              animate={{ scaleY: open }}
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
          );
        })}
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

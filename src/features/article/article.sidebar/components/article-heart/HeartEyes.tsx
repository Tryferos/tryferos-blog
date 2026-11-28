'use client';

import { motion } from 'motion/react';

import { heartGeometry } from '../../data/heart.geometry';
import { smilePath } from '../../lib/article-heart/heart-smile';
import {
  heartBlink,
  heartBounceSpring,
  heartEyeWander,
  heartTapSquash,
} from '@/data/motion.tokens';

type Props = {
  fill: number;
  taps: number;
  isHappy: boolean;
  className: string;
};

export function HeartEyes({ fill, taps, isHappy, className }: Props) {
  if (isHappy) {
    return (
      <g className={className}>
        {heartGeometry.eyeCenters.map(x => (
          <path
            key={x}
            d={smilePath(x)}
            fill="none"
            strokeWidth={heartGeometry.strokeWidth}
            strokeLinecap="round"
          />
        ))}
      </g>
    );
  }

  const open = 1 + fill * heartGeometry.fullEyeGrowth;

  return (
    <motion.g
      animate={{ x: heartEyeWander.x }}
      transition={heartEyeWander.transition}
      className={className}
    >
      {heartGeometry.eyeCenters.map(x => (
        <motion.g
          key={`${String(x)}-${String(taps)}`}
          initial={{
            scaleX: open * heartTapSquash.x,
            scaleY: open * heartTapSquash.y,
          }}
          animate={{ scaleX: open, scaleY: open }}
          transition={heartBounceSpring}
          className="origin-center transform-fill"
        >
          <motion.ellipse
            cx={x}
            cy={heartGeometry.eyeY}
            rx={heartGeometry.eyeRadiusX}
            ry={heartGeometry.eyeRadiusY}
            stroke="none"
            animate={{ scaleY: heartBlink.scaleY }}
            transition={heartBlink.transition}
            className="origin-center transform-fill"
          />
        </motion.g>
      ))}
    </motion.g>
  );
}

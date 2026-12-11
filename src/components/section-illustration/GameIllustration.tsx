'use client';

import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import * as m from 'motion/react-m';
import { useId } from 'react';

import { sectionIllustrationVariants as variants } from '@/data/motion.tokens';

import { Gamepad } from './Gamepad';
import { IllustrationDefs } from './IllustrationDefs.shared';
import { LevelCard } from './LevelCard';

type Props = { isAnimated: boolean };

export function GameIllustration({ isAnimated }: Props) {
  const id = useId();
  const slabEdge = `${id}-slab-edge`;
  const columns = `${id}-columns`;
  const hatch = `${id}-hatch`;

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <m.svg
          viewBox="0 0 360 240"
          aria-hidden
          className="absolute inset-0 size-full"
          variants={variants.sequence}
          initial={isAnimated ? 'hidden' : false}
          animate="shown"
        >
          <IllustrationDefs
            slabEdge={slabEdge}
            columns={columns}
            hatch={hatch}
          />
          <g filter={`url(#${slabEdge})`}>
            <rect
              x="16"
              y="18"
              width="328"
              height="204"
              fill="var(--plate-ink)"
            />
            <g stroke="var(--plate-red)" strokeWidth="4">
              <line x1="316" y1="30" x2="360" y2="30" />
              <line x1="332" y1="40" x2="360" y2="40" />
              <line x1="0" y1="214" x2="40" y2="214" />
            </g>
          </g>
          <m.g variants={variants.fadeIn}>
            <rect
              x="16"
              y="18"
              width="328"
              height="204"
              fill={`url(#${columns})`}
              opacity="0.14"
            />
          </m.g>
          <LevelCard hatch={hatch} />
          <Gamepad />
        </m.svg>
      </MotionConfig>
    </LazyMotion>
  );
}

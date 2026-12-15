'use client';

import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import * as m from 'motion/react-m';
import { useId } from 'react';

import { sectionIllustrationVariants as variants } from '@/data/motion.tokens';

import { IllustrationDefs } from './IllustrationDefs.shared';
import { IsometricStack } from './IsometricStack';
import { PromptCard } from './PromptCard';

type Props = { isAnimated: boolean };

export function DrawingIllustration({ isAnimated }: Props) {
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
              <line x1="0" y1="200" x2="40" y2="200" />
              <line x1="0" y1="210" x2="26" y2="210" />
              <line x1="318" y1="30" x2="360" y2="30" />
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
          <PromptCard hatch={hatch} />
          <IsometricStack hatch={hatch} />
        </m.svg>
      </MotionConfig>
    </LazyMotion>
  );
}

'use client';

import * as m from 'motion/react-m';

import { sectionIllustrationVariants as variants } from '@/data/motion.tokens';

type Props = { hatch: string };

export function PenTool({ hatch }: Props) {
  return (
    <>
      <g stroke="var(--plate-paper)" strokeWidth="1.5">
        <m.circle
          variants={variants.popIn}
          className="origin-center transform-fill"
          cx="226"
          cy="48"
          r="11"
          fill="var(--plate-sheet)"
        />
        <m.circle
          variants={variants.popIn}
          className="origin-center transform-fill"
          cx="254"
          cy="48"
          r="11"
          fill="var(--plate-red)"
        />
        <m.circle
          variants={variants.popIn}
          className="origin-center transform-fill"
          cx="282"
          cy="48"
          r="11"
          fill={`url(#${hatch})`}
        />
      </g>
      <m.path
        variants={variants.drawIn}
        d="M196 178 C214 84 286 70 318 150"
        fill="none"
        stroke="var(--plate-red)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <m.g
        variants={variants.fadeIn}
        stroke="var(--plate-paper)"
        strokeWidth="1.5"
      >
        <line x1="196" y1="178" x2="214" y2="84" />
        <line x1="318" y1="150" x2="286" y2="70" />
        <circle cx="214" cy="84" r="4" fill="var(--plate-paper)" />
        <circle cx="286" cy="70" r="4" fill="var(--plate-paper)" />
        <rect
          x="191.5"
          y="173.5"
          width="9"
          height="9"
          fill="var(--plate-sheet)"
          stroke="var(--plate-ink)"
        />
        <rect
          x="313.5"
          y="145.5"
          width="9"
          height="9"
          fill="var(--plate-sheet)"
          stroke="var(--plate-ink)"
        />
      </m.g>
      <m.path
        variants={variants.glideIn}
        d="M324 160 v24 l6 -6 l5 11 l5 -2 l-5 -11 h9 Z"
        fill="var(--plate-sheet)"
        stroke="var(--plate-ink)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </>
  );
}

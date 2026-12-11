'use client';

import * as m from 'motion/react-m';

import { sectionIllustrationVariants as variants } from '@/data/motion.tokens';

const coins = [
  { cx: 132, cy: 92 },
  { cx: 156, cy: 82 },
  { cx: 180, cy: 92 },
];

type Props = { hatch: string };

export function LevelCard({ hatch }: Props) {
  return (
    <>
      <m.g variants={variants.riseIn}>
        <rect
          x="40"
          y="46"
          width="220"
          height="150"
          rx="6"
          fill="var(--plate-sheet)"
        />
        <rect
          x="54"
          y="58"
          width="36"
          height="10"
          rx="5"
          fill="var(--plate-red)"
        />
        <rect x="40" y="168" width="96" height="28" fill={`url(#${hatch})`} />
        <rect x="190" y="140" width="70" height="56" fill={`url(#${hatch})`} />
        <rect
          x="72"
          y="140"
          width="22"
          height="28"
          rx="4"
          fill="var(--plate-ink)"
        />
        <rect
          x="210"
          y="112"
          width="22"
          height="28"
          rx="4"
          fill="var(--plate-red)"
          opacity="0.35"
        />
      </m.g>
      <m.path
        variants={variants.drawIn}
        d="M94 146 C120 40 196 40 214 112"
        fill="none"
        stroke="var(--plate-red)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <g fill="var(--plate-red)" stroke="var(--plate-ink)" strokeWidth="1.5">
        {coins.map(coin => (
          <m.circle
            key={coin.cx}
            variants={variants.popIn}
            className="origin-center transform-fill"
            cx={coin.cx}
            cy={coin.cy}
            r="7"
          />
        ))}
      </g>
    </>
  );
}

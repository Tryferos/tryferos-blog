'use client';

import * as m from 'motion/react-m';

import { sectionIllustrationVariants as variants } from '@/data/motion.tokens';

export function Gamepad() {
  return (
    <m.g variants={variants.glideIn}>
      <path
        d="M250 150 C232 150 222 166 222 188 C222 206 238 210 248 198 L258 186 H306 L316 198 C326 210 342 206 342 188 C342 166 332 150 314 150 Z"
        fill="var(--plate-sheet)"
        stroke="var(--plate-paper)"
        strokeWidth="2"
      />
      <path
        d="M246 164 v20 M236 174 h20"
        stroke="var(--plate-ink)"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle cx="318" cy="166" r="6" fill="var(--plate-red)" />
      <circle cx="306" cy="178" r="6" fill="var(--plate-ink)" />
      <circle cx="330" cy="178" r="6" fill="var(--plate-ink)" />
    </m.g>
  );
}

import type { Ref } from 'react';
import { createPortal } from 'react-dom';

import { blanketMotion } from '@/data/motion.tokens';
import { ThemeMascot } from './ThemeMascot';

type Props = { night: boolean; ref: Ref<SVGSVGElement> };

export function ThemeBlanket({ night, ref }: Props) {
  return createPortal(
    <svg
      ref={ref}
      aria-hidden
      className="theme-blanket pointer-events-none fixed inset-0 z-50 size-full"
    >
      <g data-hem="" fill="none">
        <path strokeWidth="30" className="stroke-mascot-ink/15" />
        <path strokeWidth="24" className="stroke-primary" />
        <path strokeWidth="18" className="stroke-mascot-ink/20" />
        <path
          strokeWidth="2"
          strokeDasharray="5 7"
          strokeLinecap="round"
          className="stroke-white/80"
        />
      </g>
      <g
        data-arms=""
        className={night ? 'stroke-mascot-arm' : 'stroke-mascot-rays'}
      >
        <path
          d="M-32 0 Q-39 40 -12 58 M32 0 Q39 40 12 58"
          fill="none"
          strokeWidth="13"
          strokeLinecap="round"
        />
      </g>
      <g data-head="">
        <g className={night ? 'fill-mascot-arm' : 'fill-mascot-sun'}>
          {[-1, 1].map(side => (
            <g key={side} transform={`scale(${String(side)} 1)`}>
              <path
                data-effort=""
                opacity="0"
                d="M21 -5Q24 -10 26 -9C28 -7 25 -6 21 -5Z M22 -2Q27 -3 26 -1Q25 0 22 -2Z"
              />
            </g>
          ))}
        </g>
        <g transform="translate(-20 -20)">
          <ThemeMascot night={night} large />
        </g>
      </g>
      <g
        data-hands=""
        className={night ? 'fill-mascot-moon' : 'fill-mascot-sun'}
      >
        {[-blanketMotion.span, blanketMotion.span].map(x => (
          <g key={x} transform={`translate(${String(x)} 0)`}>
            <g data-hand="">
              <ellipse cy="3" rx="12" ry="14" className="fill-mascot-ink/25" />
              <rect x="-11" y="-14" width="22" height="28" rx="11" />
              <path
                d="M-6 -4Q-6 -8 -2 -9"
                fill="none"
                strokeLinecap="round"
                strokeWidth="3"
                className="stroke-white/55"
              />
            </g>
          </g>
        ))}
      </g>
    </svg>,
    document.body,
  );
}

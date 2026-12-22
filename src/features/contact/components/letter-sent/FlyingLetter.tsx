import type { CSSProperties } from 'react';

import { letterMotion } from '@/data/letter.motion';

const { glideIn } = letterMotion;

const glideStyle: CSSProperties & Record<`--glide-${string}`, string> = {
  '--glide-x': `${String(glideIn.x)}px`,
  '--glide-y': `${String(glideIn.y)}px`,
};

export function FlyingLetter() {
  return (
    <svg
      viewBox="-20 0 300 168"
      aria-hidden
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="letter-colors h-auto w-80 max-w-full"
    >
      <Cloud className="fill-muted" transform="translate(150 30) scale(0.62)" />
      <path
        d="M-14 82C-4 110 28 120 36 101C41 87 22 83 22 97C22 113 56 116 86 106"
        strokeWidth={2}
        strokeDasharray="0.5 7"
        className="stroke-muted-foreground/50"
      />
      <g className="letter-glide" style={glideStyle}>
        <g transform="translate(140 84) rotate(-9)">
          <Wing transform="translate(48 -8)" />
          <Wing transform="translate(-48 -8) scale(-1 1)" />
          <Envelope />
        </g>
      </g>
      <Cloud className="fill-muted" transform="translate(36 118) scale(0.7)" />
      <Cloud className="fill-secondary" transform="translate(122 118)" />
      <path
        d={heartOutline}
        transform="translate(250 98) rotate(14) scale(0.9)"
        className="fill-primary"
      />
      <path
        d="M66 34V46M60 40H72"
        strokeWidth={2.5}
        className="stroke-mascot-vocabulary"
      />
      <circle cx={92} cy={18} r={3} className="fill-mascot-travel" />
      <circle cx={196} cy={14} r={3} className="fill-mascot-codebase" />
    </svg>
  );
}

function Envelope() {
  return (
    <>
      <rect
        x={-54}
        y={-35}
        width={108}
        height={70}
        rx={8}
        className="fill-(--envelope-outside)"
      />
      <path
        d="M-51 32L-5 -4Q0 -8 5 -4L51 32Q49 35 46 35H-46Q-49 35 -51 32Z"
        className="fill-(--envelope-fold)"
      />
      <path
        d="M-51 -32Q-49 -35 -46 -35H46Q49 -35 51 -32L6 6Q0 11 -6 6Z"
        strokeWidth={1.5}
        className="fill-(--envelope-fold) stroke-(--envelope-edge)"
      />
      <path d="M-40 -29H-14" strokeWidth={3} className="stroke-white/40" />
      <circle cy={6} r={11} className="fill-primary" />
      <path
        d={heartOutline}
        transform="translate(0 6)"
        className="fill-white"
      />
    </>
  );
}

type WingProps = { transform: string };

function Wing({ transform }: WingProps) {
  return (
    <g
      transform={transform}
      strokeWidth={1.5}
      className="stroke-(--envelope-edge)"
    >
      <path
        d="M-6 6C-4 -20 16 -40 48 -42C49 -33 45 -27 39 -24C43 -24 45 -23 47 -21C44 -12 38 -8 31 -7C34 -6 35 -4 36 -2C28 10 8 14 -6 6Z"
        className="fill-(--letter-paper)"
      />
      <path d="M39 -24C32 -22 26 -21 20 -21M31 -7C26 -6 21 -6 16 -7" />
    </g>
  );
}

type CloudProps = { transform: string; className: string };

function Cloud({ transform, className }: CloudProps) {
  return (
    <path
      d="M18 46A15 15 0 0 1 18 16A22 22 0 0 1 58 10A17 17 0 0 1 86 20A13 13 0 0 1 86 46Z"
      transform={transform}
      className={className}
    />
  );
}

const heartOutline =
  'M0 6C-8 0 -6 -6 -2.6 -5.4C-1.2 -5.2 -0.4 -4.4 0 -3.4C0.4 -4.4 1.2 -5.2 2.6 -5.4C6 -6 8 0 0 6Z';

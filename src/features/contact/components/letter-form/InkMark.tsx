import { useId } from 'react';

type Props = { signedOn: Date | undefined };

export function InkMark({ signedOn }: Props) {
  const id = useId();
  const inkId = `${id}-ink`;
  const topId = `${id}-top`;
  const bottomId = `${id}-bottom`;

  return (
    <svg
      aria-hidden
      data-part="mark"
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
      className="letter-mark font-header text-ink-red"
    >
      <defs>
        <filter id={inkId} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency={0.22}
            numOctaves={3}
            seed={7}
            result="grain"
          />
          <feColorMatrix
            in="grain"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 5 -1.5"
            result="patches"
          />
          <feDisplacementMap in="SourceGraphic" in2="grain" scale={2} />
          <feComposite operator="in" in2="patches" />
        </filter>
        <path id={topId} d="M18 60A42 42 0 0 1 102 60" />
        <path id={bottomId} d="M10.5 60A49.5 49.5 0 0 0 109.5 60" />
      </defs>
      <g filter={`url(#${inkId})`}>
        <circle cx={60} cy={60} r={56} strokeWidth={3} />
        <circle cx={60} cy={60} r={37} strokeWidth={1.5} />
        <g
          stroke="none"
          fill="currentColor"
          textAnchor="middle"
          className="font-semibold"
        >
          <text fontSize={11} letterSpacing={2}>
            <textPath href={`#${topId}`} startOffset="50%">
              TRYFEROS.NET
            </textPath>
          </text>
          <text fontSize={9} letterSpacing={1.6}>
            <textPath href={`#${bottomId}`} startOffset="50%">
              SPECIAL DELIVERY
            </textPath>
          </text>
          <text x={60} y={62} fontSize={22} letterSpacing={1}>
            SENT
          </text>
          <text x={60} y={76} fontSize={9.5} letterSpacing={0.6}>
            {signedOn && postmarkFormat.format(signedOn).toUpperCase()}
          </text>
        </g>
        <path d="M34 42H86M42 83H78" strokeWidth={1.5} />
      </g>
    </svg>
  );
}

const postmarkFormat = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
});

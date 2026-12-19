import { ThemeLegs } from './ThemeLegs';
import { ThemeSun } from './ThemeSun';

const eyes = [
  { side: 'left', x: -5 },
  { side: 'right', x: 5 },
];

type Props = { night: boolean; large?: boolean; className?: string };

export function ThemeMascot({ night, large = false, className }: Props) {
  return (
    <svg
      width="40"
      height="40"
      overflow="visible"
      viewBox="0 0 40 40"
      aria-hidden
      className={className}
    >
      {large && <ThemeLegs night={night} />}
      {night ? (
        <path
          className="fill-mascot-moon"
          d="M20 2C21.7 2 22.3 3.4 21.6 5C17.9 13.8 26.2 22.1 35 18.4C36.6 17.7 38 18.3 38 20A18 18 0 1 1 20 2Z"
        />
      ) : (
        <ThemeSun large={large} />
      )}
      {large && (
        <path
          d={night ? 'M6.5 17Q7.8 10.2 14 8' : 'M10 17Q11.4 12 16 10.5'}
          fill="none"
          strokeLinecap="round"
          strokeWidth="2"
          className="stroke-white/55"
        />
      )}
      <g transform={night ? 'translate(16 24)' : 'translate(20 20)'}>
        {eyes.map(eye => (
          <g key={eye.side} transform={`translate(${String(eye.x)} 0)`}>
            {large && (
              <path
                data-smile=""
                d="M-2.6 1Q0 -4 2.6 1"
                opacity="0"
                fill="none"
                strokeWidth="2.4"
                strokeLinecap="round"
                className="stroke-mascot-ink"
              />
            )}
            <ellipse
              data-eye={eye.side}
              rx="2"
              ry="3.5"
              className="fill-mascot-ink"
            />
          </g>
        ))}
      </g>
    </svg>
  );
}

const rayStep = 45;
const rays = Array.from({ length: 8 }, (_, index) => index * rayStep);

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
      {night ? (
        <path
          className="fill-mascot-moon"
          d="M20 2C21.7 2 22.3 3.4 21.6 5C17.9 13.8 26.2 22.1 35 18.4C36.6 17.7 38 18.3 38 20A18 18 0 1 1 20 2Z"
        />
      ) : (
        <g className="fill-mascot-rays">
          {rays.map(angle => (
            <path
              key={angle}
              transform={`rotate(${String(angle)} 20 20)`}
              d="M14 9L17.6 2Q20 -2 22.4 2L26 9Z"
            />
          ))}
          <circle cx="20" cy="20" r="14" className="fill-mascot-sun" />
        </g>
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
        {large && (
          <path
            data-strain=""
            d="M-7 -2L-3.5 0L-7 2M7 -2L3.5 0L7 2"
            className="stroke-mascot-ink"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2.4"
            opacity="0"
          />
        )}
        <g data-eyes="" className="fill-mascot-ink">
          <ellipse cx="-5" rx="2" ry="3.5" />
          <ellipse cx="5" rx="2" ry="3.5" />
        </g>
      </g>
    </svg>
  );
}

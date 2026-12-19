const rayStep = 45;
const rays = Array.from({ length: 8 }, (_, index) => index * rayStep);
const legGap = 180;
const standingRays = rays.filter(angle => angle !== legGap);

type Props = { large: boolean };

export function ThemeSun({ large }: Props) {
  if (!large) {
    return (
      <g>
        <g
          className="stroke-mascot-rays"
          strokeWidth="3.5"
          strokeLinecap="round"
        >
          {rays.map(angle => (
            <path
              key={angle}
              transform={`rotate(${String(angle)} 20 20)`}
              d="M20 2.5V4.5"
            />
          ))}
        </g>
        <circle cx="20" cy="20" r="12" className="fill-mascot-sun" />
      </g>
    );
  }
  return (
    <g className="fill-mascot-rays">
      {standingRays.map(angle => (
        <path
          key={angle}
          transform={`rotate(${String(angle)} 20 20)`}
          d="M14 9L17.6 2Q20 -2 22.4 2L26 9Z"
        />
      ))}
      <circle cx="20" cy="20" r="14" className="fill-mascot-sun" />
    </g>
  );
}

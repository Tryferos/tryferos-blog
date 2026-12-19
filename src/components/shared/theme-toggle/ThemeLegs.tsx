const toeReach = 1.4;
const toeDrop = 1.6;

const hips = {
  night: { y: 33, left: 11, right: 21, length: 8 },
  day: { y: 32, left: 15, right: 25, length: 13 },
};

type Props = { night: boolean };

export function ThemeLegs({ night }: Props) {
  const hip = night ? hips.night : hips.day;
  const sides = [
    { name: 'left', x: hip.left, toe: -1 },
    { name: 'right', x: hip.right, toe: 1 },
  ];
  return (
    <g className={night ? 'text-mascot-arm' : 'text-mascot-rays'}>
      {sides.map(side => (
        <g
          key={side.name}
          transform={`translate(${String(side.x)} ${String(hip.y)})`}
        >
          <g data-leg={side.name}>
            <path
              d={`M0 0V${String(hip.length)}`}
              stroke="currentColor"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <ellipse
              cx={side.toe * toeReach}
              cy={hip.length + toeDrop}
              rx="3.4"
              ry="2.2"
              fill="currentColor"
            />
          </g>
        </g>
      ))}
    </g>
  );
}

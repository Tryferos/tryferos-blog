const rayStep = 45;
const rays = Array.from({ length: 8 }, (_, index) => index * rayStep);
const legGap = 180;
const standingRays = rays.filter(angle => angle !== legGap);

export function ThemeSun() {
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

import { mascotGeometry } from '../../data/project-mascot.geometry';

export function LinterRuler() {
  return (
    <g strokeWidth={1.6} strokeLinecap="round" className="stroke-mascot-ink/50">
      {mascotGeometry.rulerTicks.map(tick => (
        <line
          key={tick.x}
          x1={tick.x}
          x2={tick.x}
          y1={mascotGeometry.rulerTop}
          y2={mascotGeometry.rulerTop + tick.length}
        />
      ))}
    </g>
  );
}

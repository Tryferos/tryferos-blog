import { MascotEmote } from './MascotEmote.shared';
import { mascotGeometry } from '../../data/project-mascot.geometry';

export function SkillsPlus() {
  return (
    <MascotEmote origin="origin-center transform-fill">
      <path
        d={mascotGeometry.plus}
        strokeWidth={mascotGeometry.strokeWidth}
        strokeLinecap="round"
        className="stroke-mascot-skills"
      />
    </MascotEmote>
  );
}

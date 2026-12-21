import { juggledShapes } from '../../data/project-mascot.geometry';
import { MascotEmote } from './MascotEmote.shared';

export function SkillsJuggle() {
  return (
    <>
      <MascotEmote>
        <circle {...juggledShapes.circle} className="fill-mascot-codebase" />
      </MascotEmote>
      <MascotEmote position={1}>
        <rect {...juggledShapes.square} className="fill-mascot-vocabulary" />
      </MascotEmote>
      <MascotEmote position={2}>
        <path
          d={juggledShapes.triangle}
          strokeWidth="1.6"
          strokeLinejoin="round"
          className="fill-mascot-travel stroke-mascot-travel"
        />
      </MascotEmote>
    </>
  );
}

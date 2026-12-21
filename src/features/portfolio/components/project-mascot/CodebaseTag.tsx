import {
  codeTagPaths,
  emoteStrokeWidth,
} from '../../data/project-mascot.geometry';
import { MascotEmote } from './MascotEmote.shared';

const strokes = [codeTagPaths.left, codeTagPaths.slash, codeTagPaths.right];

export function CodebaseTag() {
  return strokes.map((stroke, index) => (
    <MascotEmote key={stroke} position={index}>
      <path
        d={stroke}
        fill="none"
        strokeWidth={emoteStrokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-mascot-codebase"
      />
    </MascotEmote>
  ));
}

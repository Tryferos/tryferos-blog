import { flyingLetters, letterSize } from '../../data/project-mascot.geometry';
import { MascotEmote } from './MascotEmote.shared';

export function VocabularyLetters() {
  return flyingLetters.map(({ letter, x, y }, index) => (
    <MascotEmote key={letter} position={index}>
      <text
        x={x}
        y={y}
        fontSize={letterSize}
        textAnchor="middle"
        className="fill-mascot-vocabulary font-header font-semibold"
      >
        {letter}
      </text>
    </MascotEmote>
  ));
}

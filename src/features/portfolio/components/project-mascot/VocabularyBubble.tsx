import { MascotEmote } from './MascotEmote.shared';
import { mascotGeometry } from '../../data/project-mascot.geometry';

export function VocabularyBubble() {
  return (
    <MascotEmote origin="origin-bottom-left transform-fill">
      <path d={mascotGeometry.bubble} className="fill-foreground" />
      <text
        {...mascotGeometry.bubbleText}
        textAnchor="middle"
        className="fill-background font-header font-semibold"
      >
        Aa
      </text>
    </MascotEmote>
  );
}

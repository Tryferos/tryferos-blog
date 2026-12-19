import { blanketMotion } from '@/data/motion.tokens';
import * as blanketModel from '@/models/blanket.model';

export function pullBlanket(svg: SVGSVGElement, icon: DOMRect, night: boolean) {
  const { width, height } = svg.getBoundingClientRect();
  const frames = blanketModel.timeline({ width, height, icon, night });
  const timing = {
    duration: night
      ? blanketMotion.downMilliseconds
      : blanketMotion.upMilliseconds,
    fill: 'both',
  } as const;
  const parts = ['head', 'eyes', 'hands', 'arms', 'strain'] as const;
  for (const part of parts) {
    const layer = svg.querySelector(`[data-${part}]`);
    layer?.animate(
      frames.map(frame => frame[part]),
      timing,
    );
  }
  const steps = blanketModel.legs(night);
  for (const side of ['left', 'right'] as const) {
    svg.querySelector(`[data-leg=${side}]`)?.animate(steps[side], timing);
  }
  const stitches = frames.map(frame => frame.hem);
  for (const path of svg.querySelectorAll('[data-hem] path')) {
    path.animate(stitches, timing);
  }
  document.documentElement.animate(
    frames.map(frame => frame.clip),
    {
      ...timing,
      pseudoElement: '::view-transition-old(root)',
    },
  );
}

import * as blanketModel from '@/models/blanket.model';

export function pullBlanket(svg: SVGSVGElement, icon: DOMRect, night: boolean) {
  const { width, height } = svg.getBoundingClientRect();
  const stage = { width, height, icon, night };
  const frames = blanketModel.timeline(stage);
  const timing = {
    duration: blanketModel.duration(night),
    fill: 'both',
  } as const;
  const parts = ['head', 'hands', 'arms'] as const;
  for (const part of parts) {
    const layer = svg.querySelector(`[data-${part}]`);
    layer?.animate(
      frames.map(frame => frame[part]),
      timing,
    );
  }
  const handFrames = frames.map(frame => frame.hand);
  for (const hand of svg.querySelectorAll('[data-hand]')) {
    hand.animate(handFrames, timing);
  }
  const steps = blanketModel.legs(night);
  const looks = blanketModel.eyes(night);
  for (const side of ['left', 'right'] as const) {
    svg.querySelector(`[data-leg=${side}]`)?.animate(steps[side], timing);
    svg.querySelector(`[data-eye=${side}]`)?.animate(looks[side], timing);
  }
  const { origins, drops } = blanketModel.droplets(stage);
  svg.querySelector('[data-effort]')?.animate(origins, timing);
  for (const mark of svg.querySelectorAll('[data-effort] path')) {
    mark.animate(drops, timing);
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

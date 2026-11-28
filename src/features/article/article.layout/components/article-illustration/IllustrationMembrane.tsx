'use client';

import { useEffect, useRef } from 'react';

import { startMembrane } from '../../lib/membrane';

type Props = { image: HTMLImageElement };

export function IllustrationMembrane({ image }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    return canvas ? startMembrane(canvas, image) : undefined;
  }, [image]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 size-full scale-110"
    />
  );
}

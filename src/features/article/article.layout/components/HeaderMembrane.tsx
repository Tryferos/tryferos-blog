'use client';

import { useEffect, useRef } from 'react';

import { startMembrane } from '../lib/membrane';

export function HeaderMembrane() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    return canvas ? startMembrane(canvas) : undefined;
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 size-full"
    />
  );
}

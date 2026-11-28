import { effect, frame, frameLoop, init, surface } from 'vgpu';
import type { Effect, Frame, FrameLoopHandle, Gpu, Surface } from 'vgpu';

import membraneShader from '../shaders/membrane.wgsl';
import {
  membraneDots,
  membraneMaxDpr,
  membranePluckSlots,
} from '@/data/header-membrane.config';
import { membranePluckForce, membraneWave } from '@/data/motion.tokens';

type Pluck = { x: number; y: number; startedAt: number; force: number };
type Rgba = [red: number, green: number, blue: number, alpha: number];

const silentPluckSlot = [0, 0, 0, 0];
const halves = 2;
const millisecondsPerSecond = 1000;
const channelMax = 255;
const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

const secondsNow = () => performance.now() / millisecondsPerSecond;

const resolveCssColor = (cssColor: string): Rgba => {
  const context = document.createElement('canvas').getContext('2d', {
    willReadFrequently: true,
  });
  if (!context) return [0, 0, 0, 1];
  context.fillStyle = cssColor;
  context.fillRect(0, 0, 1, 1);
  const [red = 0, green = 0, blue = 0, alpha = 0] = context.getImageData(
    0,
    0,
    1,
    1,
  ).data;
  return [
    red / channelMax,
    green / channelMax,
    blue / channelMax,
    alpha / channelMax,
  ];
};

const readThemeColors = (element: Element) => {
  const styles = getComputedStyle(element);
  return {
    color: resolveCssColor(styles.getPropertyValue('--foreground')),
    accent: resolveCssColor(styles.getPropertyValue('--primary')),
  };
};

type Scene = {
  gpu: Gpu;
  canvasSurface: Surface;
  membrane: Effect;
};

const createScene = async (canvas: HTMLCanvasElement): Promise<Scene> => {
  const gpu = await init({ label: 'header-membrane' });
  const canvasSurface = surface(gpu, canvas, {
    dpr: [1, membraneMaxDpr],
    alphaMode: 'premultiplied',
    clearColor: [0, 0, 0, 0],
  });
  const membrane = effect(gpu, membraneShader, {
    label: 'header-membrane',
    set: {
      membrane: {
        resolution: [...canvasSurface.size],
        dpr: canvasSurface.dpr,
        time: 0,
        ...readThemeColors(canvas),
        gap: membraneDots.gap,
        dotRadius: membraneDots.radius,
        idleOpacity: membraneDots.idleOpacity,
        displacement: membraneWave.displacement,
        speed: membraneWave.pixelsPerSecond,
        ringWidth: membraneWave.ringWidth,
        decay: membraneWave.decayPerSecond,
        spread: membraneWave.spread,
        plucks: toSlots([]),
      },
    },
  });
  return { gpu, canvasSurface, membrane };
};

const toSlots = (plucks: readonly Pluck[]) =>
  Array.from({ length: membranePluckSlots }, (_, index) => {
    const pluck = plucks[index];
    return pluck
      ? [pluck.x, pluck.y, pluck.startedAt, pluck.force]
      : silentPluckSlot;
  });

const centerOf = (element: Element) => {
  const bounds = element.getBoundingClientRect();
  return { x: bounds.width / halves, y: bounds.height / halves };
};

const driveMembrane = (
  { gpu, canvasSurface, membrane }: Scene,
  canvas: HTMLCanvasElement,
) => {
  const origin = secondsNow();
  const plucks: Pluck[] = [];
  let loop: FrameLoopHandle | undefined;

  const elapsed = () => secondsNow() - origin;

  const draw = (current: Frame) => {
    membrane.set({
      membrane: {
        resolution: [...canvasSurface.size],
        dpr: canvasSurface.dpr,
        time: elapsed(),
        plucks: toSlots(plucks),
      },
    });
    current.pass(canvasSurface, membrane);
  };

  const isSettled = () => {
    const latest = plucks.at(-1);
    return (
      !latest || elapsed() - latest.startedAt > membraneWave.lifetimeSeconds
    );
  };

  const drawOnce = () => {
    if (!loop) frame(gpu, draw);
  };

  const animate = () => {
    loop ??= frameLoop(gpu, current => {
      draw(current);
      if (!isSettled()) return;
      plucks.length = 0;
      loop?.stop();
      loop = undefined;
    });
  };

  const pluck = ({ x, y }: { x: number; y: number }) => {
    plucks.push({ x, y, startedAt: elapsed(), force: membranePluckForce });
    if (plucks.length > membranePluckSlots) plucks.shift();
    animate();
  };

  const onPointerDown = (event: PointerEvent) => {
    const bounds = canvas.getBoundingClientRect();
    pluck({ x: event.clientX - bounds.left, y: event.clientY - bounds.top });
  };

  const resizeObserver = new ResizeObserver(drawOnce);
  const themeObserver = new MutationObserver(() => {
    membrane.set({ membrane: readThemeColors(canvas) });
    drawOnce();
  });
  resizeObserver.observe(canvas);
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class'],
  });

  const host = canvas.parentElement;
  const prefersReducedMotion = matchMedia(reducedMotionQuery).matches;
  if (prefersReducedMotion) {
    drawOnce();
  } else {
    host?.addEventListener('pointerdown', onPointerDown);
    pluck(centerOf(canvas));
  }

  return () => {
    host?.removeEventListener('pointerdown', onPointerDown);
    resizeObserver.disconnect();
    themeObserver.disconnect();
    loop?.stop();
    membrane.dispose();
    canvasSurface.dispose();
    void gpu.settled().then(() => {
      gpu.dispose();
    });
  };
};

export function startMembrane(canvas: HTMLCanvasElement) {
  let stop: (() => void) | undefined;
  let isDisposed = false;

  void createScene(canvas).then(
    scene => {
      if (isDisposed) {
        scene.gpu.dispose();
        return;
      }
      stop = driveMembrane(scene, canvas);
    },
    () => undefined,
  );

  return () => {
    isDisposed = true;
    stop?.();
  };
}

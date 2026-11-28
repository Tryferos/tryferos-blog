import {
  effect,
  frame,
  frameLoop,
  init,
  sampler,
  surface,
  texture,
} from 'vgpu';
import type {
  Effect,
  Frame,
  FrameLoopHandle,
  Gpu,
  Surface,
  Texture,
} from 'vgpu';

import membraneShader from '../shaders/membrane.wgsl';
import {
  membraneFoldShading,
  membraneMaxDpr,
  membranePluckSlots,
} from '@/data/illustration-membrane.config';
import { membranePluckForce, membraneWave } from '@/data/motion.tokens';

type Point = { x: number; y: number };
type Pluck = Point & { startedAt: number; force: number };

const silentPluckSlot = [0, 0, 0, 0];
const halves = 2;
const millisecondsPerSecond = 1000;
const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

const secondsNow = () => performance.now() / millisecondsPerSecond;

const toSlots = (plucks: readonly Pluck[]) =>
  Array.from({ length: membranePluckSlots }, (_, index) => {
    const pluck = plucks[index];
    return pluck
      ? [pluck.x, pluck.y, pluck.startedAt, pluck.force]
      : silentPluckSlot;
  });

const uploadImage = async (gpu: Gpu, image: HTMLImageElement) => {
  const bitmap = await createImageBitmap(image);
  const size = [bitmap.width, bitmap.height] as const;
  const illustration = texture(gpu, {
    kind: '2d',
    size,
    format: 'rgba8unorm',
    usage: ['texture_binding', 'copy_dst', 'render_attachment'],
    label: 'illustration',
  });
  gpu.gpu.queue.copyExternalImageToTexture(
    { source: bitmap },
    { texture: illustration.gpu },
    size,
  );
  bitmap.close();
  return illustration;
};

type Scene = {
  gpu: Gpu;
  canvasSurface: Surface;
  illustration: Texture;
  membrane: Effect;
};

const createScene = async (
  canvas: HTMLCanvasElement,
  image: HTMLImageElement,
): Promise<Scene> => {
  const gpu = await init({ label: 'illustration-membrane' });
  const illustration = await uploadImage(gpu, image);
  const canvasSurface = surface(gpu, canvas, {
    dpr: [1, membraneMaxDpr],
    alphaMode: 'premultiplied',
    clearColor: [0, 0, 0, 0],
  });
  const membrane = effect(gpu, membraneShader, {
    label: 'illustration-membrane',
    set: {
      illustration,
      illustrationSampler: sampler(gpu, {
        magFilter: 'linear',
        minFilter: 'linear',
      }),
      membrane: {
        resolution: [...canvasSurface.size],
        imageSize: [...illustration.size],
        dpr: canvasSurface.dpr,
        time: 0,
        displacement: membraneWave.displacement,
        speed: membraneWave.pixelsPerSecond,
        ringWidth: membraneWave.ringWidth,
        decay: membraneWave.decayPerSecond,
        spread: membraneWave.spread,
        shading: membraneFoldShading,
        plucks: toSlots([]),
      },
    },
  });
  return { gpu, canvasSurface, illustration, membrane };
};

const contentSelector = 'a, button, input, label, svg, [role="button"]';

const hasOwnText = (element: Element) =>
  [...element.childNodes].some(
    node => node.nodeType === Node.TEXT_NODE && node.textContent?.trim(),
  );

const isOverContent = (target: EventTarget | null) =>
  target instanceof Element &&
  (target.closest(contentSelector) !== null || hasOwnText(target));

const layoutPoint = (canvas: HTMLCanvasElement, { x, y }: Point): Point => {
  const bounds = canvas.getBoundingClientRect();
  return {
    x: ((x - bounds.left) * canvas.clientWidth) / bounds.width,
    y: ((y - bounds.top) * canvas.clientHeight) / bounds.height,
  };
};

export type MembraneTap = { pageX: number; pageY: number };

const driveMembrane = (
  scene: Scene,
  canvas: HTMLCanvasElement,
  onTap: (tap: MembraneTap) => void,
) => {
  const { gpu, canvasSurface, illustration, membrane } = scene;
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

  const pluck = ({ x, y }: Point) => {
    plucks.push({ x, y, startedAt: elapsed(), force: membranePluckForce });
    if (plucks.length > membranePluckSlots) plucks.shift();
    animate();
  };

  const onPointerDown = (event: PointerEvent) => {
    pluck(layoutPoint(canvas, { x: event.clientX, y: event.clientY }));
    if (isOverContent(event.target)) return;
    onTap({ pageX: event.pageX, pageY: event.pageY });
  };

  const resizeObserver = new ResizeObserver(drawOnce);
  resizeObserver.observe(canvas);

  const host = canvas.closest<HTMLElement>('[data-membrane-area]');
  host?.addEventListener('pointerdown', onPointerDown);
  pluck({
    x: canvas.clientWidth / halves,
    y: canvas.clientHeight / halves,
  });

  return () => {
    host?.removeEventListener('pointerdown', onPointerDown);
    resizeObserver.disconnect();
    loop?.stop();
    membrane.dispose();
    illustration.dispose();
    canvasSurface.dispose();
    void gpu.settled().then(() => {
      gpu.dispose();
    });
  };
};

export function startMembrane(
  canvas: HTMLCanvasElement,
  image: HTMLImageElement,
  onTap: (tap: MembraneTap) => void,
) {
  const prefersReducedMotion = matchMedia(reducedMotionQuery).matches;
  if (prefersReducedMotion) return undefined;

  let stop: (() => void) | undefined;
  let isDisposed = false;

  void createScene(canvas, image).then(
    scene => {
      if (isDisposed) {
        scene.gpu.dispose();
        return;
      }
      stop = driveMembrane(scene, canvas, onTap);
    },
    () => undefined,
  );

  return () => {
    isDisposed = true;
    stop?.();
  };
}

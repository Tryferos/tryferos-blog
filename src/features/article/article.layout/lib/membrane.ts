import {
  effect,
  frame,
  frameLoop,
  init,
  sampler,
  surface,
  texture,
} from 'vgpu';
import type { Frame, FrameLoopHandle, Gpu } from 'vgpu';

import membraneShader from '../shaders/membrane.wgsl';
import {
  membraneEvents,
  membraneFoldShading,
  membraneMaxDpr,
  membranePhases,
  membranePluckSlots,
} from '../data/illustration-membrane.config';
import { membranePluckForce, membraneWave } from '@/data/motion.tokens';
import { nextState } from '@/lib/state-machine';
import type {
  MembraneEvent,
  MembranePhase,
  MembraneTap,
  Pluck,
  Point,
  Scene,
} from '../types/membrane.types';
import type { Transitions } from '@/types/state-machine.types';

const { starting, running, disposed } = membranePhases;
const { ready, dispose } = membraneEvents;

const lifecycle: Transitions<MembranePhase, MembraneEvent> = {
  starting: { [ready]: running, [dispose]: disposed },
  running: { [dispose]: disposed },
  disposed: {},
};

const silentPluckSlot = [0, 0, 0, 0];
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
    node =>
      node.nodeType === Node.TEXT_NODE &&
      (node.textContent?.trim() ?? '') !== '',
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
    const hasTooManyPlucks = plucks.length > membranePluckSlots;
    if (hasTooManyPlucks) plucks.shift();
    animate();
  };

  const onPointerDown = (event: PointerEvent) => {
    if (isOverContent(event.target)) return;
    pluck(layoutPoint(canvas, { x: event.clientX, y: event.clientY }));
    onTap({ pageX: event.pageX, pageY: event.pageY });
  };

  const resizeObserver = new ResizeObserver(drawOnce);
  resizeObserver.observe(canvas);

  const host = canvas.closest<HTMLElement>('[data-membrane-area]');
  host?.addEventListener('pointerdown', onPointerDown);
  drawOnce();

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

  let phase: MembranePhase = starting;
  let stop: (() => void) | undefined;

  void createScene(canvas, image).then(
    scene => {
      phase = nextState(lifecycle, phase, ready);
      const isRunning = phase === running;
      if (!isRunning) {
        scene.gpu.dispose();
        return;
      }
      stop = driveMembrane(scene, canvas, onTap);
    },
    () => {
      phase = nextState(lifecycle, phase, dispose);
    },
  );

  return () => {
    phase = nextState(lifecycle, phase, dispose);
    stop?.();
  };
}

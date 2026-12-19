import type { Term } from '@/types/vocabulary.types';

export const performanceTerms: Term[] = [
  {
    name: 'Frame budget',
    meaning: 'The time available to draw each frame, about 16.67 ms at 60 fps.',
  },
  {
    name: 'Frame pacing',
    meaning: 'Deliver frames at regular intervals.',
  },
  {
    id: 'performance-percentile-frame-times-p99-1-lows',
    name: 'p99 frame time vs 1% lows',
    meaning:
      'p99 marks the slowest 1% frame-time threshold. 1% lows report slow frames in FPS.',
  },
  {
    name: 'Hitches / stutter',
    meaning:
      'A hitch is a noticeably late frame. Repeated uneven delivery can feel like stutter.',
  },
  {
    name: 'CPU-bound vs GPU-bound',
    meaning: 'Frame speed depends on whether the CPU or GPU takes longer.',
  },
  {
    name: 'Profiling / GPU timers',
    meaning: 'Time GPU work in the same scene before and after a change.',
  },
  {
    name: 'Draw calls',
    meaning:
      'Commands that submit geometry for drawing. A single submission can include many objects.',
  },
  {
    id: 'performance-instancing-batching',
    name: 'Instancing vs batching',
    meaning:
      'Instancing repeats one mesh. Batching groups work into fewer draw calls.',
  },
  {
    name: 'LOD (level of detail)',
    meaning: 'Use simpler geometry when an object takes up less screen space.',
  },
  {
    name: 'HLOD',
    meaning:
      'Replace distant objects with one simpler model, like a whole city block.',
  },
  {
    name: 'Impostors',
    meaning: 'Replace distant geometry with an image or simple mesh.',
  },
  {
    id: 'performance-culling-frustum-occlusion-distance-small-object',
    name: 'Frustum, occlusion and distance culling',
    meaning:
      'Skip objects outside the view, hidden behind others or too far away.',
  },
  {
    name: 'Streaming',
    meaning:
      'Load parts of the world as players approach and release assets after they leave.',
  },
  {
    id: 'responsiveness-prefetching',
    name: 'Prefetching',
    meaning:
      'Load assets before they’re needed, like the next room as you approach a door.',
  },
  {
    id: 'performance-asset-compression-texture-mesh',
    name: 'Asset compression',
    meaning:
      'Texture and mesh compression can target download size, decoded memory or GPU storage.',
  },
  {
    id: 'performance-shader-precompilation-pipeline-cache',
    name: 'Shader precompilation vs pipeline cache',
    meaning:
      'Compile shaders early and reuse cached pipelines to avoid stalls.',
  },
  {
    name: 'Time slicing / amortization',
    meaning: 'Spread a costly task over several frames.',
    related: { section: 'game', id: 'performance-frame-budget' },
  },
  {
    id: 'performance-dynamic-resolution-upscaling',
    name: 'Dynamic resolution vs upscaling',
    meaning:
      'Dynamic resolution adjusts render size. Upscaling enlarges the result.',
  },
  {
    name: 'Overdraw',
    meaning:
      'Several overlapping fragments can process the same pixel in one frame.',
  },
  {
    name: 'Thermal throttling',
    meaning: 'A hot device can slow itself down.',
  },
  {
    name: 'Quality presets / scalability',
    meaning:
      'Bundle settings such as shadow distance, particle count and resolution into tiers.',
  },
  {
    id: 'responsiveness-graceful-degradation',
    name: 'Graceful degradation',
    meaning: 'Fall back to simpler effects during overload or failure.',
  },
  {
    id: 'responsiveness-progressive-enhancement',
    name: 'Progressive enhancement',
    meaning: 'Start with a working baseline on target platforms.',
  },
];

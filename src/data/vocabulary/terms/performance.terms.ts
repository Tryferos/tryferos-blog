import type { Term } from '@/types/vocabulary.types';

export const performanceTerms: Term[] = [
  {
    name: 'Frame budget',
    meaning:
      'At 60 fps a frame interval is about 16.67 ms. Set the target for a specific device and account for overlapping CPU and GPU work.',
  },
  {
    name: 'Frame pacing',
    meaning:
      'Deliver frames at regular intervals. Two runs can average the same frame rate while one feels much smoother.',
  },
  {
    id: 'performance-percentile-frame-times-p99-1-lows',
    name: 'p99 frame time vs 1% lows',
    meaning:
      'p99 is the frame duration at the 99th percentile. A 1% low summarises slow frames in FPS. Its exact calculation varies by tool.',
  },
  {
    name: 'Hitches / stutter',
    meaning:
      'A hitch is a noticeably late frame. Repeated uneven delivery can feel like stutter.',
  },
  {
    name: 'CPU-bound vs GPU-bound',
    meaning:
      'Identify whether CPU work or graphics processing limits frame delivery. Confirm it with a performance capture.',
  },
  {
    name: 'Profiling / GPU timers',
    meaning:
      'Measure a repeatable scene before and after a change. GPU timers help isolate expensive rendering passes.',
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
      'Instancing reuses geometry for many copies. Batching groups compatible work into fewer submissions and can use instancing.',
  },
  {
    name: 'LOD (level of detail)',
    meaning:
      'Use simpler geometry when an object takes up less screen space. Blend levels to limit visible popping.',
  },
  {
    name: 'HLOD',
    meaning:
      'Hierarchical level of detail combines distant objects into a shared proxy, like a simplified city block.',
  },
  {
    name: 'Impostors',
    meaning:
      'Replace distant geometry with an image or simple mesh. Check where a moving camera exposes the illusion.',
  },
  {
    id: 'performance-culling-frustum-occlusion-distance-small-object',
    name: 'Frustum, occlusion and distance culling',
    meaning:
      'Skip objects outside the view or hidden behind others. Distance and small-object thresholds can also remove visible detail.',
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
      'Request likely future assets before they are needed, like the next room near a doorway.',
  },
  {
    id: 'performance-asset-compression-texture-mesh',
    name: 'Asset compression',
    meaning:
      'Texture and mesh compression can target download size, decoded memory or GPU storage. Check each budget independently.',
  },
  {
    id: 'performance-shader-precompilation-pipeline-cache',
    name: 'Shader precompilation vs pipeline cache',
    meaning:
      'Prepare shaders ahead of use or reuse pipeline work from a cache. Test the first encounter with a cold cache for hitches.',
  },
  {
    name: 'Time slicing / amortization',
    meaning:
      'Spread a costly task over several frames. Set how long the result can stay out of date.',
    related: { section: 'game', id: 'performance-frame-budget' },
  },
  {
    id: 'performance-dynamic-resolution-upscaling',
    name: 'Dynamic resolution vs upscaling',
    meaning:
      'Dynamic resolution changes the internal render size under load. Upscaling reconstructs a larger image, even from a fixed input size.',
  },
  {
    name: 'Overdraw',
    meaning:
      'Several overlapping fragments can process the same pixel in one frame. Dense transparent particles can cause heavy overdraw.',
  },
  {
    name: 'Thermal throttling',
    meaning:
      'A hot device can slow itself down. Check frame delivery after sustained play as well as at startup.',
  },
  {
    name: 'Quality presets / scalability',
    meaning:
      'Bundle settings such as shadow distance, particle count and resolution into tiers. Keep gameplay cues readable on every tier.',
  },
  {
    id: 'responsiveness-graceful-degradation',
    name: 'Graceful degradation',
    meaning:
      'Fall back to simpler effects during overload or failure. Reduce particles while keeping hazard boundaries clear.',
  },
  {
    id: 'responsiveness-progressive-enhancement',
    name: 'Progressive enhancement',
    meaning:
      'Start with a working baseline on target platforms. Add optional haptics where supported and preserve visual cues everywhere.',
  },
];

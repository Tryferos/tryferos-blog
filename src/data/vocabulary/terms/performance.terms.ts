import type { Term } from '@/types/vocabulary.types';

export const performanceTerms: Term[] = [
  {
    name: 'Frame budget',
    meaning: 'The time each frame has to finish: 16.6 ms at 60 fps.',
  },
  {
    name: 'Frame pacing',
    meaning: 'Delivering frames at even intervals, not just a high average.',
  },
  {
    name: 'Percentile frame times (p99 / 1 % lows)',
    meaning: 'Measuring the worst frames, not just the average.',
  },
  {
    name: 'Hitches / stutter',
    meaning: 'Sudden long frames that break smooth motion.',
  },
  {
    name: 'CPU-bound vs GPU-bound',
    meaning: 'Whether the processor or the graphics card is the bottleneck.',
  },
  {
    name: 'Bandwidth-bound / fill-rate-bound',
    meaning: 'Limited by memory traffic or by how many pixels can be written.',
  },
  {
    name: 'Draw calls',
    meaning:
      'Individual requests from the CPU telling the GPU to draw something.',
  },
  {
    name: 'State changes',
    meaning:
      'Switching shaders, textures or blend modes between draws, which costs time.',
  },
  {
    name: 'Instancing / batching',
    meaning: 'Drawing many copies or similar objects in one call.',
  },
  {
    name: 'GPU-driven rendering',
    meaning:
      'The GPU decides what to draw itself, with little CPU involvement.',
  },
  {
    name: 'Indirect draws',
    meaning: 'Draw commands whose counts and arguments are written by the GPU.',
  },
  {
    name: 'LOD (level of detail)',
    meaning: 'Simpler versions of a model used as it gets farther away.',
  },
  {
    name: 'HLOD',
    meaning: 'Merging many distant objects into one simplified proxy.',
  },
  {
    name: 'Impostors',
    meaning: 'Flat images standing in for distant 3D objects.',
  },
  {
    name: 'Culling (frustum, occlusion, distance, small-object)',
    meaning:
      'Skipping objects that can’t be seen: off-screen, hidden, too far or too small.',
  },
  {
    name: 'Hierarchical Z-buffer (HZB)',
    meaning: 'A depth pyramid used to test quickly whether objects are hidden.',
  },
  {
    name: 'Streaming',
    meaning:
      'Loading parts of the world and assets in the background as needed.',
  },
  {
    name: 'Asset compression (texture, mesh)',
    meaning:
      'Shrinking textures and meshes on disk and in memory, often in GPU-ready formats.',
  },
  {
    name: 'Shader precompilation / pipeline cache',
    meaning:
      'Compiling shaders ahead of time so they don’t stutter on first use.',
  },
  {
    name: 'Shader permutations',
    meaning: 'The many variants generated from one shader by feature switches.',
  },
  {
    name: 'Register pressure / occupancy',
    meaning:
      'Shaders using many registers leave room for fewer threads at once.',
  },
  {
    name: 'Async compute',
    meaning: 'Running compute work alongside graphics to fill idle GPU time.',
  },
  {
    name: 'Time slicing / amortization',
    meaning: 'Spreading expensive work across several frames.',
  },
  {
    name: 'Job system / multithreading',
    meaning: 'Splitting work into small jobs that run across all CPU cores.',
  },
  {
    name: 'Data-oriented design / cache locality',
    meaning:
      'Laying data out the way it’s processed so the CPU cache stays warm.',
  },
  {
    name: 'Memory pools / allocation-free frames',
    meaning: 'Reusing pre-allocated memory so frames never call the allocator.',
  },
  {
    name: 'Dynamic resolution / upscaling',
    meaning:
      'Lowering render resolution under load and scaling the image back up.',
  },
  {
    name: 'Variable rate shading (VRS)',
    meaning:
      'Shading some screen areas at lower rates where detail won’t be missed.',
  },
  {
    name: 'Profiling / GPU timers',
    meaning: 'Measuring where frame time actually goes.',
  },
  {
    name: 'Overdraw',
    meaning: 'Shading the same pixel many times in one frame.',
  },
  {
    name: 'Thermal throttling',
    meaning: 'Hardware slowing itself down when it gets too hot.',
  },
];

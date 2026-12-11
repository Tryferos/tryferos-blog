import type { Term } from '@/types/vocabulary.types';

export const responsivenessTerms: Term[] = [
  {
    name: 'Perceived latency',
    meaning: 'How slow something feels, which can differ from how slow it is.',
  },
  {
    name: 'Optimistic UI',
    meaning: 'Showing the result of an action before the server confirms it.',
  },
  {
    name: 'Graceful degradation',
    meaning: 'Falling back to a simpler experience when something fails.',
  },
  {
    name: 'Progressive enhancement',
    meaning:
      'Starting from a basic version that works everywhere and adding extras where supported.',
  },
  {
    name: 'Skeleton screens / placeholders',
    meaning: 'Grey shapes that stand in for content while it loads.',
  },
  {
    name: 'Instant feedback',
    meaning: 'Acknowledging every input within a frame or two.',
  },
  {
    name: 'Debounce / throttle',
    meaning:
      'Waiting for input to settle, or capping how often an action runs.',
  },
  {
    name: 'Prefetching',
    meaning: 'Loading what’s likely needed next before it’s asked for.',
  },
  {
    name: 'Loading masking (corridors, elevators, fades)',
    meaning: 'Hiding load times behind slow corridors, lifts or fades.',
  },
];

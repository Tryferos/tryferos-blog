import type { Term } from '@/types/vocabulary.types';

export const productionTerms: Term[] = [
  {
    name: 'Kill switches / feature flags',
    meaning: 'Toggles to turn features on or off without shipping a new build.',
  },
  {
    name: 'A/B captures',
    meaning: 'Matched screenshots of two builds or settings for comparison.',
  },
  {
    name: 'Blind review',
    meaning: 'Judging versions without knowing which is which.',
  },
  {
    name: 'Reference matching (photo targets)',
    meaning: 'Comparing renders side by side with real photos.',
  },
  {
    name: 'Look development',
    meaning:
      'Defining how materials, light and camera together give the intended look.',
  },
  {
    name: 'Telemetry / heatmaps',
    meaning: 'Recording player data, often drawn as hotspots on a map.',
  },
  {
    name: 'Playtesting',
    meaning: 'Watching real players play to find what’s confusing or unfun.',
  },
  {
    name: 'Crash reporting',
    meaning:
      'Automatically collecting crash data and stack traces from players.',
  },
  {
    name: 'Bisecting regressions',
    meaning:
      'Halving the range of builds to find the change that broke something.',
  },
  {
    name: 'Visual regression testing',
    meaning:
      'Automatically comparing screenshots to catch unwanted visual changes.',
  },
];

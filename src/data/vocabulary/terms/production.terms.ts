import type { Term } from '@/types/vocabulary.types';

export const productionTerms: Term[] = [
  {
    name: 'Prototype vs vertical slice',
    meaning:
      'A prototype tests an idea. A vertical slice shows a small part at final quality.',
  },
  {
    name: 'Placeholder art',
    meaning:
      'Use temporary shapes or images to test scale and timing before investing in finished assets.',
  },
  {
    name: 'Debug overlay / developer console',
    meaning: 'View live values on screen or enter commands in a console.',
  },
  {
    name: 'Input recording and replay',
    meaning: 'Record player actions and play them back to reproduce a session.',
  },
  {
    name: 'Playtesting',
    meaning: 'Watch people play without coaching.',
  },
  {
    id: 'production-a-b-captures',
    name: 'Side-by-side captures',
    meaning:
      'Compare builds or settings at the same camera pose, time, seed and exposure.',
  },
  {
    name: 'Blind review',
    meaning: 'Hide which variant is which and vary presentation order.',
  },
  {
    id: 'production-reference-matching-photo-targets',
    name: 'Reference matching',
    meaning: 'Compare a render with a photograph or stylised reference.',
  },
  {
    id: 'production-telemetry-heatmaps',
    name: 'Telemetry and heatmaps',
    meaning: 'Log play events and map where they happen to reveal patterns.',
  },
  {
    id: 'systems-fuzzing',
    name: 'Fuzzing',
    meaning:
      'Feed generated inputs or action sequences into a system to expose failures.',
  },
  {
    id: 'systems-property-based-testing',
    name: 'Property-based testing',
    meaning: 'Check that a rule holds across many generated inputs.',
  },
  {
    id: 'systems-golden-snapshot-tests',
    name: 'Golden tests and snapshots',
    meaning: 'Compare current output with a saved, approved result.',
  },
  {
    related: { section: 'design', id: 'polish-visual-regression-testing' },
    name: 'Visual regression testing',
    meaning: 'Compare rendered images against approved baselines.',
  },
  {
    name: 'Crash reporting',
    meaning:
      'Collect available context such as build, platform and stack trace when a game fails.',
  },
  {
    name: 'Bisecting regressions',
    meaning:
      'Test a midpoint between known good and bad builds to narrow down a reproducible regression.',
  },
  {
    id: 'systems-regression-gates',
    name: 'Regression gates',
    meaning:
      'Block a release when a required test fails or performance falls below a set target.',
  },
  {
    id: 'production-kill-switches-feature-flags',
    name: 'Feature flags vs kill switches',
    meaning:
      'Flags switch features on or off. A kill switch shuts one down quickly.',
  },
];

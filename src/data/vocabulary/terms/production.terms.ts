import type { Term } from '@/types/vocabulary.types';

export const productionTerms: Term[] = [
  {
    name: 'Prototype vs vertical slice',
    meaning:
      'A prototype tests one question quickly. A vertical slice demonstrates a short playable section at the intended production quality.',
  },
  {
    name: 'Placeholder art',
    meaning:
      'Use temporary shapes or images to test scale and timing before investing in finished assets.',
  },
  {
    name: 'Debug overlay / developer console',
    meaning:
      'Use an overlay for live values and collision visualisation. A console accepts commands, like loading a particular test room.',
  },
  {
    name: 'Input recording and replay',
    meaning:
      'Capture inputs, starting state and timing so a test can run again. For non-deterministic systems, record state snapshots too.',
  },
  {
    name: 'Playtesting',
    meaning:
      'Watch people play without coaching. Note confusion, retries and completion, then ask what they experienced.',
  },
  {
    id: 'production-a-b-captures',
    name: 'Side-by-side captures',
    meaning:
      'Compare builds or settings at the same camera pose, time, seed and exposure. A/B tests with players answer a different question.',
  },
  {
    name: 'Blind review',
    meaning:
      'Hide which variant is which and vary presentation order. Decide what reviewers should judge before showing the images.',
  },
  {
    id: 'production-reference-matching-photo-targets',
    name: 'Reference matching',
    meaning:
      'Compare a render with a photograph or stylised reference. Match scale, camera and lighting before judging differences.',
  },
  {
    id: 'production-telemetry-heatmaps',
    name: 'Telemetry and heatmaps',
    meaning:
      'Record selected events to answer a question. A heatmap can show where players repeatedly miss a jump.',
  },
  {
    id: 'systems-fuzzing',
    name: 'Fuzzing',
    meaning:
      'Feed generated inputs or action sequences into a system to expose failures. Inputs can be structured as well as random.',
  },
  {
    id: 'systems-property-based-testing',
    name: 'Property-based testing',
    meaning:
      'Test a rule across many generated cases, like saving and loading every valid inventory without losing items.',
  },
  {
    id: 'systems-golden-snapshot-tests',
    name: 'Golden tests and snapshots',
    meaning:
      'Compare output with an approved reference. A snapshot can capture state, text or a rendered image.',
  },
  {
    related: { section: 'design', id: 'polish-visual-regression-testing' },
    name: 'Visual regression testing',
    meaning:
      'Compare rendered images against approved baselines. Fix the camera, time and seed, with tolerances for platform differences.',
  },
  {
    name: 'Crash reporting',
    meaning:
      'Collect available context such as build, platform and stack trace when a game fails. Some failures prevent a report from uploading.',
  },
  {
    name: 'Bisecting regressions',
    meaning:
      'Test a midpoint between known good and bad builds to narrow down a reproducible regression. Repeat trials for intermittent failures.',
  },
  {
    id: 'systems-regression-gates',
    name: 'Regression gates',
    meaning:
      'Block a release when a repeatable scene exceeds a performance threshold or a required test fails. Account for measurement noise.',
  },
  {
    id: 'production-kill-switches-feature-flags',
    name: 'Feature flags vs kill switches',
    meaning:
      'A feature flag selects behaviour. A kill switch quickly disables a feature. Remote changes need supporting infrastructure.',
  },
];

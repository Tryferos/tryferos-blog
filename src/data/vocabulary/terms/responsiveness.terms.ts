import type { Term } from '@/types/vocabulary.types';

export const responsivenessTerms: Term[] = [
  {
    id: 'multiplayer-input-to-photon-latency',
    name: 'Input-to-photon latency',
    meaning:
      'Time from physical input to a visible response. Input sampling, simulation, rendering and display queues contribute even offline.',
  },
  {
    name: 'Perceived latency',
    meaning: 'How slow something feels, which can differ from how slow it is.',
  },
  {
    name: 'Instant feedback',
    meaning:
      'Acknowledge accepted input promptly, such as a pressed button or recoil. Measure the full delay on target devices.',
    related: { section: 'game', id: 'multiplayer-input-to-photon-latency' },
  },
  {
    related: { section: 'design', id: 'motion-optimistic-ui' },
    name: 'Optimistic UI',
    meaning:
      'Show a backpack item moving immediately. If the server rejects the move, restore the item and explain what happened.',
  },
  {
    aliases: ['responsiveness-skeleton-screens-placeholders'],
    related: {
      section: 'design',
      id: 'components-loading-states-skeleton-screens',
    },
    name: 'Loading feedback / skeleton screens',
    meaning:
      'Use placeholders to preview an inventory layout, a spinner for an unknown wait or a progress bar when the amount of work is measurable.',
  },
  {
    id: 'responsiveness-loading-masking-corridors-elevators-fades',
    name: 'Loading masking',
    meaning:
      'Hide asset loading behind a lift ride, corridor or fade. Check that slower storage does not leave players trapped without feedback.',
  },
  {
    id: 'responsiveness-debounce-throttle',
    name: 'Debounce vs throttle',
    meaning:
      'Debounce waits for a pause in input. Throttle limits how often a preview updates. Suppressing combat presses can change play.',
  },
];

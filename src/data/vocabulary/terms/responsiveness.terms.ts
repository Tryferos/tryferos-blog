import type { Term } from '@/types/vocabulary.types';

export const responsivenessTerms: Term[] = [
  {
    id: 'multiplayer-input-to-photon-latency',
    name: 'Input-to-photon latency',
    meaning: 'Time from physical input to a visible response.',
  },
  {
    name: 'Perceived latency',
    meaning: 'How slow something feels, which can differ from how slow it is.',
  },
  {
    name: 'Instant feedback',
    meaning: 'Show a response as soon as input registers.',
    related: { section: 'game', id: 'multiplayer-input-to-photon-latency' },
  },
  {
    related: { section: 'design', id: 'motion-optimistic-ui' },
    name: 'Optimistic UI',
    meaning: 'Show a change immediately and undo it if the server rejects it.',
  },
  {
    aliases: ['responsiveness-skeleton-screens-placeholders'],
    related: {
      section: 'design',
      id: 'components-loading-states-skeleton-screens',
    },
    name: 'Loading feedback / skeleton screens',
    meaning:
      'Preview the layout with placeholders, show a spinner or track progress with a bar.',
  },
  {
    id: 'responsiveness-loading-masking-corridors-elevators-fades',
    name: 'Loading masking',
    meaning: 'Hide asset loading behind a lift ride, corridor or fade.',
  },
  {
    id: 'responsiveness-debounce-throttle',
    name: 'Debounce vs throttle',
    meaning:
      'Debounce waits for a pause. Throttle limits how often an action runs.',
  },
];

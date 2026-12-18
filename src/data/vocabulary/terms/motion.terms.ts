import type { Term } from '@/types/vocabulary.types';

export const motionTerms: Term[] = [
  { name: 'Microinteractions', meaning: 'Tiny responses to a single action.' },
  { name: 'Easing curves', meaning: 'How speed changes over a motion.' },
  {
    name: 'Spring physics',
    meaning:
      'Stiffness, damping, mass and initial velocity shape how a spring settles. Some tools also expose duration.',
  },
  { name: 'Duration scale', meaning: 'A set of named timings for motion.' },
  {
    name: 'Transform origin',
    meaning:
      'The pivot for scaling or rotating. Open a menu from the corner next to its trigger.',
  },
  {
    name: 'Stagger',
    meaning: 'Items start one after another, not all at once.',
  },
  {
    name: 'Enter / exit choreography',
    meaning: 'The order and direction things arrive and leave.',
  },
  {
    name: 'Shared element transitions',
    meaning: 'An element morphs from one screen into the next.',
  },
  {
    name: 'Layout animation',
    meaning: 'Items glide to their new spots when the layout changes.',
  },
  {
    name: 'Interruptible animation',
    meaning:
      'A new action can redirect a moving element from its current position without a jump.',
  },
  {
    name: 'Press feedback / scale on tap',
    meaning: 'A small shrink or darken while pressed.',
  },
  {
    name: 'Hover intent',
    meaning:
      'Use a brief delay or pointer direction to avoid opening a menu when someone is just passing over it.',
  },
  {
    name: 'Direct manipulation',
    meaning: 'Acting on the object itself, by dragging or resizing.',
  },
  {
    name: 'Drag and drop affordances',
    related: { section: 'design', id: 'accessibility-non-drag-alternatives' },
    meaning:
      'Grips and drop zones show what can move and where. Offer controls like Move up and Move down too.',
  },
  {
    name: 'Gestures',
    meaning:
      'Swipe, pinch or long-press to act. Pair hidden gestures with visible alternatives such as zoom buttons.',
  },
  {
    name: 'Scroll-linked animation',
    meaning: 'Motion driven by scroll position.',
  },
  { name: 'Haptics', meaning: 'Small vibrations that confirm a touch.' },
  {
    name: 'Reduced motion',
    meaning:
      'Respect the reduced motion setting. Replace a sweeping slide with an instant change and keep the success message visible.',
  },
];

import type { Term } from '@/types/vocabulary.types';

export const motionTerms: Term[] = [
  {
    name: 'Microinteractions',
    meaning: 'Tiny responses to a single action.',
  },
  {
    name: 'Easing curves',
    meaning: 'How speed changes over a motion.',
  },
  {
    name: 'Spring physics',
    meaning: 'Motion driven by stiffness and damping, not a timer.',
  },
  {
    name: 'Duration scale',
    meaning: 'A set of named timings for motion.',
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
    meaning: 'Motion that reverses smoothly if you change your mind.',
  },
  {
    name: 'Press feedback / scale on tap',
    meaning: 'A small shrink or darken while pressed.',
  },
  {
    name: 'Hover intent',
    meaning: 'Waiting or aiming before opening a menu on hover.',
  },
  {
    name: 'Optimistic UI',
    meaning: 'Show the result instantly; sync in the background.',
  },
  {
    name: 'Direct manipulation',
    meaning: 'Acting on the object itself, by dragging or resizing.',
  },
  {
    name: 'Drag and drop affordances',
    meaning: 'Grips, lift and drop zones that show what can move.',
  },
  {
    name: 'Gestures',
    meaning: 'Swipe, pinch and long-press as input.',
  },
  {
    name: 'Scroll-linked animation',
    meaning: 'Motion driven by scroll position.',
  },
  {
    name: 'Haptics',
    meaning: 'Small vibrations that confirm a touch.',
  },
  {
    name: 'Undo over confirm',
    meaning: 'Let the action happen, then offer undo.',
  },
  {
    name: 'Reduced motion',
    meaning: 'Respecting the setting that asks for less movement.',
  },
];

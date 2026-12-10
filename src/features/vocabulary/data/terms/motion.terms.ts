import type { Term } from '../../types/vocabulary.types';

export const motionTerms: Term[] = [
  {
    name: 'Microinteractions',
    meaning: 'Tiny responses to a single action.',
    prompt: 'Animate the like heart with a small burst on tap.',
  },
  {
    name: 'Easing curves',
    meaning: 'How speed changes over a motion.',
    prompt: 'Use ease-out for entrances, ease-in for exits.',
  },
  {
    name: 'Spring physics',
    meaning: 'Motion driven by stiffness and damping, not a timer.',
    prompt: 'Use a spring with slight overshoot for the panel.',
  },
  {
    name: 'Duration scale',
    meaning: 'A set of named timings for motion.',
    prompt: 'Durations: 120ms for hovers, 240ms for panels.',
  },
  {
    name: 'Stagger',
    meaning: 'Items start one after another, not all at once.',
    prompt: 'Stagger the list items in by 40ms each.',
  },
  {
    name: 'Enter / exit choreography',
    meaning: 'The order and direction things arrive and leave.',
    prompt: 'Fade and rise in on enter; fade out faster on exit.',
  },
  {
    name: 'Shared element transitions',
    meaning: 'An element morphs from one screen into the next.',
    prompt: 'Morph the thumbnail into the article hero.',
  },
  {
    name: 'Layout animation',
    meaning: 'Items glide to their new spots when the layout changes.',
    prompt: 'Animate layout changes when cards are filtered out.',
  },
  {
    name: 'Interruptible animation',
    meaning: 'Motion that reverses smoothly if you change your mind.',
    prompt: 'Make the drawer interruptible; reverse from where it is.',
  },
  {
    name: 'Press feedback / scale on tap',
    meaning: 'A small shrink or darken while pressed.',
    prompt: 'Scale buttons to 0.97 while pressed.',
  },
  {
    name: 'Hover intent',
    meaning: 'Waiting or aiming before opening a menu on hover.',
    prompt: 'Use hover intent so menus don’t open on fly-by.',
  },
  {
    name: 'Optimistic UI',
    meaning: 'Show the result instantly; sync in the background.',
    prompt: 'Update the list optimistically; roll back on error.',
  },
  {
    name: 'Direct manipulation',
    meaning: 'Acting on the object itself, by dragging or resizing.',
    prompt: 'Let users drag the crop handles directly.',
  },
  {
    name: 'Drag and drop affordances',
    meaning: 'Grips, lift and drop zones that show what can move.',
    prompt: 'Show a grip handle, lift on drag, highlight the drop zone.',
  },
  {
    name: 'Gestures',
    meaning: 'Swipe, pinch and long-press as input.',
    prompt: 'Swipe left on a row to reveal delete.',
  },
  {
    name: 'Scroll-linked animation',
    meaning: 'Motion driven by scroll position.',
    prompt: 'Tie a reading progress bar to scroll position.',
  },
  {
    name: 'Haptics',
    meaning: 'Small vibrations that confirm a touch.',
    prompt: 'Add a light haptic tick when the toggle flips.',
  },
  {
    name: 'Undo over confirm',
    meaning: 'Let the action happen, then offer undo.',
    prompt: 'Skip the confirm dialog; show an Undo toast instead.',
  },
  {
    name: 'Reduced motion',
    meaning: 'Respecting the setting that asks for less movement.',
    prompt: 'Honour prefers-reduced-motion: fade instead of slide.',
  },
];

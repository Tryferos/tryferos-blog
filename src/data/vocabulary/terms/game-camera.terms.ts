import type { Term } from '@/types/vocabulary.types';

export const gameCameraTerms: Term[] = [
  {
    name: 'First-person vs third-person view',
    meaning: 'See through the character’s eyes or watch them from outside.',
  },
  {
    name: 'Top-down, side-scrolling and isometric views',
    meaning:
      'Look down from above, follow from the side or show three axes at equal scale.',
  },
  {
    name: 'Orthographic vs perspective projection',
    meaning:
      'Distance shrinks objects in perspective but leaves their size unchanged in orthographic views.',
  },
  {
    name: 'Field of view (FOV)',
    meaning:
      'The angle the camera sees. A wider angle shows more around the edges at a fixed camera position.',
  },
  {
    name: 'Fixed, follow and orbit cameras',
    meaning: 'Keep the camera fixed, follow a player or orbit a target.',
  },
  {
    name: 'Lock-on and framing',
    meaning:
      'Lock onto a target and position the camera to keep the action in view.',
  },
  {
    name: 'Zoom vs follow distance',
    meaning:
      'Zoom changes the field of view. Follow distance moves the camera.',
  },
  {
    name: 'Camera dead zone and bounds',
    meaning:
      'Let the player cross the middle third before the camera follows. Clamp the view at room edges.',
  },
  {
    id: 'game-feel-camera-lead-look-ahead',
    name: 'Camera lead / look-ahead',
    meaning:
      'Shift the camera ahead of movement. Delay the switch when a player briefly reverses direction.',
  },
  {
    id: 'game-feel-camera-damping-smoothing',
    name: 'Camera damping / smoothing',
    meaning: 'Ease towards a moving target at different rates on each axis.',
  },
  {
    name: 'Camera collision / occlusion',
    meaning: 'Bring the camera closer when a wall blocks the player.',
  },
  {
    id: 'fun-photo-mode',
    name: 'Photo mode',
    meaning: 'Frame and filter in-game screenshots.',
    related: {
      section: 'game',
      id: 'game-camera-fixed-follow-and-orbit-cameras',
    },
  },
];

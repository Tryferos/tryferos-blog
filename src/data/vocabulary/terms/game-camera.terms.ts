import type { Term } from '@/types/vocabulary.types';

export const gameCameraTerms: Term[] = [
  {
    name: 'First-person vs third-person view',
    meaning:
      'Look through the character’s eyes or follow them from outside. An over-the-shoulder view offsets the camera to keep the aiming line clear.',
  },
  {
    name: 'Top-down, side-scrolling and isometric views',
    meaning:
      'Look down from above, follow action from the side or show three equally foreshortened axes in an isometric view.',
  },
  {
    name: 'Orthographic vs perspective projection',
    meaning:
      'Orthographic projection keeps equal objects the same size at every distance. Perspective makes distant objects smaller.',
  },
  {
    name: 'Field of view (FOV)',
    meaning:
      'The angle the camera sees. A wider angle shows more around the edges at a fixed camera position.',
  },
  {
    name: 'Fixed, follow and orbit cameras',
    meaning:
      'Lock the view to the room, track a moving player or rotate around a target at a chosen distance.',
  },
  {
    name: 'Lock-on and framing',
    meaning:
      'Keep a chosen enemy and the player in view together. Release the lock when the target leaves range.',
  },
  {
    name: 'Zoom vs follow distance',
    meaning:
      'Narrowing the lens angle magnifies the view. Moving the camera closer changes the perspective between foreground and background.',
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
    meaning:
      'Ease towards a moving target at different rates on each axis. Snap to the new position after a teleport.',
  },
  {
    name: 'Camera collision / occlusion',
    meaning:
      'Bring the camera closer when a wall blocks the player. Smoothly restore the distance once the view clears.',
  },
  {
    id: 'fun-photo-mode',
    name: 'Photo mode',
    meaning:
      'A mode for composing screenshots with framing, filters or a free camera. A live match can continue while the camera moves.',
    related: {
      section: 'game',
      id: 'game-camera-fixed-follow-and-orbit-cameras',
    },
  },
];

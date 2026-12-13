import type {
  mascotEvents,
  mascotMoods,
  projectMascots,
} from '../data/project-mascot.config';

export type ProjectMascot =
  (typeof projectMascots)[keyof typeof projectMascots];
export type MascotMood = (typeof mascotMoods)[keyof typeof mascotMoods];
export type MascotEvent = (typeof mascotEvents)[keyof typeof mascotEvents];
export type MascotState = { mood: MascotMood; presses: number };
export type MascotPartProps = { mood: MascotMood };

import { mascotEvents, mascotMoods } from '../data/project-mascot.config';
import { mascotMotion } from '@/data/motion.tokens';
import type { MascotEvent, MascotMood } from '../types/project-mascot.types';

const { idle, interested, excited } = mascotMoods;
const { hover, unhover, press, settle } = mascotEvents;

const transitions: Record<
  MascotMood,
  Partial<Record<MascotEvent, MascotMood>>
> = {
  idle: { [hover]: interested, [press]: excited },
  interested: { [unhover]: idle, [press]: excited },
  excited: { [press]: excited, [settle]: idle },
};

export function nextMood(mood: MascotMood, event: MascotEvent) {
  return transitions[mood][event] ?? mood;
}

export function settledMood(mood: MascotMood, isHovered: boolean) {
  return nextMood(nextMood(mood, settle), isHovered ? hover : unhover);
}

export function moodTimeout(mood: MascotMood) {
  return mood === excited ? mascotMotion.excitedMilliseconds : undefined;
}

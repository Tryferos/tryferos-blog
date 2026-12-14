import {
  mascotEvents,
  mascotMoods,
  mascotPhases,
} from '../data/project-mascot.config';
import { mascotMotion } from '@/data/motion.tokens';
import type { StateMachine, Transitions } from '@/types/state-machine.types';
import type {
  MascotEvent,
  MascotMood,
  MascotPhase,
} from '../types/project-mascot.types';

const { idle, interested, excited, excitedWhileHovered } = mascotPhases;
const { hover, unhover, press, settle } = mascotEvents;

const transitions: Transitions<MascotPhase, MascotEvent> = {
  idle: { [hover]: interested, [press]: excited },
  interested: { [unhover]: idle, [press]: excitedWhileHovered },
  excited: { [hover]: excitedWhileHovered, [press]: excited, [settle]: idle },
  excitedWhileHovered: {
    [unhover]: excited,
    [press]: excitedWhileHovered,
    [settle]: interested,
  },
};

const settleAfterExcitement = {
  milliseconds: mascotMotion.excitedMilliseconds,
  event: settle,
};

export const mascotMachine = {
  initial: idle,
  transitions,
  timeouts: {
    excited: settleAfterExcitement,
    excitedWhileHovered: settleAfterExcitement,
  },
} satisfies StateMachine<MascotPhase, MascotEvent>;

const moods: Record<MascotPhase, MascotMood> = {
  idle: mascotMoods.idle,
  interested: mascotMoods.interested,
  excited: mascotMoods.excited,
  excitedWhileHovered: mascotMoods.excited,
};

export function moodOf(phase: MascotPhase) {
  return moods[phase];
}

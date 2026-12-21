import {
  mascotEvents,
  mascotMoods,
  mascotOrder,
  mascotPhases,
} from '@/data/project-mascot.config';
import { mascotPhaseMilliseconds } from '@/data/project-mascot.motion';
import type { StateMachine, Transitions } from '@/types/state-machine.types';
import type {
  MascotEvent,
  MascotMood,
  MascotPhase,
  ProjectMascot,
} from '@/types/project-mascot.types';

const {
  idle,
  fidgeting,
  lingering,
  sleeping,
  interested,
  pressed,
  held,
  excited,
  excitedWhileHovered,
} = mascotPhases;
const { hover, unhover, press, release, click, lift, drop, settle } =
  mascotEvents;

const unattended = {
  [hover]: interested,
  [press]: pressed,
  [lift]: held,
  [click]: excited,
};

const transitions: Transitions<MascotPhase, MascotEvent> = {
  idle: { ...unattended, [settle]: fidgeting },
  fidgeting: { ...unattended, [settle]: lingering },
  lingering: { ...unattended, [settle]: sleeping },
  sleeping: unattended,
  interested: {
    [unhover]: idle,
    [press]: pressed,
    [click]: excitedWhileHovered,
  },
  pressed: {
    [unhover]: idle,
    [release]: interested,
    [lift]: held,
    [click]: excitedWhileHovered,
  },
  held: { [drop]: excited },
  excited: { ...unattended, [hover]: excitedWhileHovered, [settle]: idle },
  excitedWhileHovered: {
    [unhover]: excited,
    [press]: pressed,
    [click]: excitedWhileHovered,
    [settle]: interested,
  },
};

const settleAfter = (milliseconds: number) => ({ milliseconds, event: settle });
const { idle: idleRest, linger, drowsy } = mascotPhaseMilliseconds;
const sharedTimeouts = {
  fidgeting: settleAfter(mascotPhaseMilliseconds.fidget),
  excited: settleAfter(mascotPhaseMilliseconds.excited),
  excitedWhileHovered: settleAfter(mascotPhaseMilliseconds.excited),
};

const napping: StateMachine<MascotPhase, MascotEvent> = {
  initial: sleeping,
  transitions,
  timeouts: {
    ...sharedTimeouts,
    idle: settleAfter(drowsy),
    lingering: settleAfter(drowsy),
  },
};

function awake(order: number): StateMachine<MascotPhase, MascotEvent> {
  const idleFor = idleRest.base + order * idleRest.stagger;
  const lingerFor = linger.base + order * linger.stagger;
  return {
    initial: idle,
    transitions,
    timeouts: {
      ...sharedTimeouts,
      idle: settleAfter(idleFor),
      lingering: settleAfter(lingerFor),
    },
  };
}

export function mascotMachine(kind: ProjectMascot, isReleased: boolean) {
  return isReleased ? awake(mascotOrder[kind]) : napping;
}

const moods: Record<MascotPhase, MascotMood> = {
  idle: mascotMoods.idle,
  fidgeting: mascotMoods.fidgeting,
  lingering: mascotMoods.idle,
  sleeping: mascotMoods.sleeping,
  interested: mascotMoods.interested,
  pressed: mascotMoods.pressed,
  held: mascotMoods.held,
  excited: mascotMoods.excited,
  excitedWhileHovered: mascotMoods.excited,
};

export function moodOf(phase: MascotPhase) {
  return moods[phase];
}

import type { StateEntry, Transitions } from '@/types/state-machine.types';

export function nextState<State extends string, Event extends string>(
  transitions: Transitions<State, Event>,
  state: State,
  event: Event,
) {
  return transitions[state][event] ?? state;
}

export function enterState<State extends string, Event extends string>(
  transitions: Transitions<State, Event>,
  entry: StateEntry<State>,
  event: Event,
): StateEntry<State> {
  const state = transitions[entry.state][event];
  const isIgnored = state === undefined;
  if (isIgnored) return entry;
  return { state, entries: entry.entries + 1 };
}

import type { StateEntry, Transitions } from '@/types/state-machine.types';

function transitionFor<State extends string, Event extends string>(
  transitions: Transitions<State, Event>,
  state: State,
  event: Event,
) {
  const row = transitions[state];
  return Object.hasOwn(row, event) ? row[event] : undefined;
}

export function nextState<State extends string, Event extends string>(
  transitions: Transitions<State, Event>,
  state: State,
  event: Event,
) {
  return transitionFor(transitions, state, event) ?? state;
}

export function enterState<State extends string, Event extends string>(
  transitions: Transitions<State, Event>,
  entry: StateEntry<State>,
  event: Event,
): StateEntry<State> {
  const state = transitionFor(transitions, entry.state, event);
  const isIgnored = state === undefined;
  if (isIgnored) return entry;
  return { state, entries: entry.entries + 1 };
}

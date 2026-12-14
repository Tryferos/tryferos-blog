import type { StateEntry, Transitions } from '@/types/state-machine.types';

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

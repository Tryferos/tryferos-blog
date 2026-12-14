import { useEffect, useReducer } from 'react';

import { enterState } from '@/lib/state-machine';
import type {
  StateEntry,
  StateMachine,
  StateSignal,
} from '@/types/state-machine.types';

export function useStateMachine<State extends string, Event extends string>(
  machine: StateMachine<State, Event>,
) {
  const [entry, signal] = useReducer(
    (current: StateEntry<State>, { event, entries }: StateSignal<Event>) => {
      const isStale = entries !== undefined && entries !== current.entries;
      return isStale
        ? current
        : enterState(machine.transitions, current, event);
    },
    { state: machine.initial, entries: 0 },
  );
  const timeout = machine.timeouts?.[entry.state];
  const timeoutMilliseconds = timeout?.milliseconds;
  const timeoutEvent = timeout?.event;
  const { entries } = entry;

  useEffect(() => {
    const hasTimeout =
      timeoutMilliseconds !== undefined && timeoutEvent !== undefined;
    if (!hasTimeout) return undefined;
    const timer = window.setTimeout(() => {
      signal({ event: timeoutEvent, entries });
    }, timeoutMilliseconds);
    return () => {
      window.clearTimeout(timer);
    };
  }, [entries, timeoutMilliseconds, timeoutEvent]);

  const send = (event: Event) => {
    signal({ event });
  };

  return { state: entry.state, send };
}

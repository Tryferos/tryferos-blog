export type Transitions<State extends string, Event extends string> = Record<
  State,
  Partial<Record<Event, State>>
>;

type StateTimeouts<State extends string, Event extends string> = Partial<
  Record<State, { milliseconds: number; event: Event }>
>;

export type StateMachine<State extends string, Event extends string> = {
  initial: NoInfer<State>;
  transitions: Transitions<State, Event>;
  timeouts?: StateTimeouts<NoInfer<State>, NoInfer<Event>>;
};

export type StateEntry<State extends string> = {
  state: State;
  entries: number;
};

export type StateSignal<Event extends string> = {
  event: Event;
  entries?: number;
};

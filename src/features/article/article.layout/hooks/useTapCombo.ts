import { useRef, useState } from 'react';

import { tapComboWindowMilliseconds } from '../data/illustration-membrane.config';
import { useStateMachine } from '@/hooks/useStateMachine';
import type { TapCombo } from '../types/use-tap-combo.types';
import type { MembraneTap } from '../types/membrane.types';
import type { StateMachine, Transitions } from '@/types/state-machine.types';

const comboStates = { idle: 'idle', active: 'active' } as const;
const comboEvents = { tap: 'tap', end: 'end' } as const;

type ComboState = (typeof comboStates)[keyof typeof comboStates];
type ComboEvent = (typeof comboEvents)[keyof typeof comboEvents];

const transitions: Transitions<ComboState, ComboEvent> = {
  idle: { [comboEvents.tap]: comboStates.active },
  active: {
    [comboEvents.tap]: comboStates.active,
    [comboEvents.end]: comboStates.idle,
  },
};

const comboMachine = {
  initial: comboStates.idle,
  transitions,
  timeouts: {
    active: {
      milliseconds: tapComboWindowMilliseconds,
      event: comboEvents.end,
    },
  },
} satisfies StateMachine<ComboState, ComboEvent>;

export function useTapCombo() {
  const { state, send } = useStateMachine(comboMachine);
  const [combo, setCombo] = useState<TapCombo>();
  const nextId = useRef(0);
  const isActive = state === comboStates.active;
  const ongoing = isActive ? combo : undefined;

  const registerTap = (tap: MembraneTap) => {
    setCombo(
      ongoing
        ? { ...tap, id: ongoing.id, count: ongoing.count + 1 }
        : { ...tap, id: nextId.current++, count: 1 },
    );
    send(comboEvents.tap);
  };

  return { combo: ongoing, registerTap };
}

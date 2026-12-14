import { useEffect } from 'react';

import { useStateMachine } from '@/hooks/useStateMachine';
import type { NudgeOptions } from '@/types/nudge.types';
import type { Transitions } from '@/types/state-machine.types';

const nudgeStates = {
  idle: 'idle',
  waiting: 'waiting',
  shown: 'shown',
  done: 'done',
} as const;

const nudgeEvents = {
  enable: 'enable',
  show: 'show',
  hide: 'hide',
  disable: 'disable',
} as const;

type NudgeState = (typeof nudgeStates)[keyof typeof nudgeStates];
type NudgeEvent = (typeof nudgeEvents)[keyof typeof nudgeEvents];

const { idle, waiting, shown, done } = nudgeStates;
const { enable, show, hide, disable } = nudgeEvents;

const transitions: Transitions<NudgeState, NudgeEvent> = {
  idle: { [enable]: waiting },
  waiting: { [show]: shown, [disable]: done },
  shown: { [hide]: done, [disable]: done },
  done: { [enable]: waiting },
};

export function useNudge({
  delayMilliseconds,
  visibleMilliseconds,
  isEnabled = true,
}: NudgeOptions) {
  const { state, send } = useStateMachine({
    initial: idle,
    transitions,
    timeouts: {
      waiting: { milliseconds: delayMilliseconds, event: show },
      shown: { milliseconds: visibleMilliseconds, event: hide },
    },
  });

  useEffect(() => {
    send(isEnabled ? enable : disable);
  }, [isEnabled, send]);

  const isShown = state === shown;
  return isEnabled && isShown;
}

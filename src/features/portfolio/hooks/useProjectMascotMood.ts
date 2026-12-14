import { useEffect, useState } from 'react';
import type { FocusEvent, MouseEvent } from 'react';

import { mascotEvents, mascotMoods } from '../data/project-mascot.config';
import { mascotMachine, moodOf } from '../lib/project-mascot-mood';
import { useStateMachine } from '@/hooks/useStateMachine';
import { playSound } from '@/lib/sounds';

export function useProjectMascotMood() {
  const { state, send } = useStateMachine(mascotMachine);
  const [presses, setPresses] = useState(0);
  const mood = moodOf(state);

  useEffect(() => {
    const isExcited = mood === mascotMoods.excited;
    if (isExcited) playSound('mascotExcited');
  }, [mood]);

  const engage = () => {
    send(mascotEvents.hover);
  };
  const disengage = () => {
    send(mascotEvents.unhover);
  };
  const press = () => {
    send(mascotEvents.press);
    setPresses(current => current + 1);
  };

  return {
    mood,
    presses,
    handlers: {
      onPointerEnter: engage,
      onPointerLeave: disengage,
      onPointerDown: press,
      onClick: (event: MouseEvent<HTMLElement>) => {
        const isKeyboardClick = event.detail === 0;
        if (isKeyboardClick) press();
      },
      onFocus: (event: FocusEvent<HTMLElement>) => {
        const isKeyboardFocus = event.currentTarget.matches(':focus-visible');
        if (isKeyboardFocus) engage();
      },
      onBlur: disengage,
    },
  };
}

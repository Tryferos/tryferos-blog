import { useEffect, useRef, useState } from 'react';
import type { FocusEvent, MouseEvent } from 'react';

import { mascotEvents, mascotMoods } from '../data/project-mascot.config';
import { moodTimeout, nextMood, settledMood } from '../lib/project-mascot-mood';
import type { MascotEvent, MascotState } from '../types/project-mascot.types';

export function useProjectMascotMood() {
  const [state, setState] = useState<MascotState>({
    mood: mascotMoods.idle,
    presses: 0,
  });
  const isHovered = useRef(false);

  useEffect(() => {
    const timeout = moodTimeout(state.mood);
    const isSettling = timeout !== undefined;
    const timer = isSettling
      ? window.setTimeout(() => {
          setState(current => ({
            ...current,
            mood: settledMood(current.mood, isHovered.current),
          }));
        }, timeout)
      : undefined;
    return () => {
      window.clearTimeout(timer);
    };
  }, [state]);

  const send = (event: MascotEvent) => {
    setState(current => ({ ...current, mood: nextMood(current.mood, event) }));
  };
  const engage = () => {
    isHovered.current = true;
    send(mascotEvents.hover);
  };
  const disengage = () => {
    isHovered.current = false;
    send(mascotEvents.unhover);
  };
  const press = () => {
    setState(current => ({
      mood: nextMood(current.mood, mascotEvents.press),
      presses: current.presses + 1,
    }));
  };

  return {
    ...state,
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

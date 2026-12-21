import { useEffect } from 'react';
import type { FocusEvent, PointerEvent } from 'react';

import { mascotEvents, mascotMoods } from '@/data/project-mascot.config';
import { mascotMachine, moodOf } from '@/lib/project-mascot-mood';
import { useStateMachine } from '@/hooks/useStateMachine';
import { playSound } from '@/lib/sounds';
import type { ProjectMascot } from '@/types/project-mascot.types';

export function useProjectMascotMood(
  mascot: ProjectMascot,
  isReleased: boolean,
) {
  const { state, send } = useStateMachine(mascotMachine(mascot, isReleased));
  const mood = moodOf(state);

  useEffect(() => {
    const isExcited = mood === mascotMoods.excited;
    if (isExcited) playSound('mascotExcited');
  }, [mood]);

  const disengage = () => {
    send(mascotEvents.unhover);
  };

  return {
    mood,
    onLift: () => {
      send(mascotEvents.lift);
    },
    onDrop: () => {
      send(mascotEvents.drop);
    },
    handlers: {
      onPointerEnter: () => {
        send(mascotEvents.hover);
      },
      onPointerLeave: disengage,
      onPointerDown: (event: PointerEvent<HTMLElement>) => {
        const isPrimaryButton = event.button === 0;
        if (isPrimaryButton) send(mascotEvents.press);
      },
      onPointerUp: () => {
        send(mascotEvents.release);
      },
      onClick: () => {
        send(mascotEvents.click);
      },
      onFocus: (event: FocusEvent<HTMLElement>) => {
        const isKeyboardFocus = event.currentTarget.matches(':focus-visible');
        if (isKeyboardFocus) send(mascotEvents.hover);
      },
      onBlur: disengage,
    },
  };
}

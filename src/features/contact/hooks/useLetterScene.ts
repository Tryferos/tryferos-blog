import { type AnimationPlaybackControls, useAnimate } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

import { helperGlances } from '@/data/letter-helper.motion';
import { letterMotion } from '@/data/letter.motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useStateMachine } from '@/hooks/useStateMachine';
import type { Transitions } from '@/types/state-machine.types';
import { part } from '../lib/scene-timeline/part';
import {
  playScene,
  shippingParts,
  signingParts,
} from '../lib/scene-timeline/shipping-timeline';
import type { HelperGlance } from '../types/letter-helper.types';
import type { ScenePart } from '../types/letter-scene.types';

const letterStates = {
  writing: 'writing',
  signing: 'signing',
  shipping: 'shipping',
  sent: 'sent',
} as const;

const letterEvents = {
  sign: 'sign',
  ship: 'ship',
  sendBack: 'sendBack',
  arrive: 'arrive',
  leave: 'leave',
  restart: 'restart',
} as const;

type LetterState = (typeof letterStates)[keyof typeof letterStates];
type LetterEvent = (typeof letterEvents)[keyof typeof letterEvents];

const { writing, signing, shipping, sent } = letterStates;
const { sign, ship, sendBack, arrive, leave, restart } = letterEvents;

const transitions: Transitions<LetterState, LetterEvent> = {
  writing: { [sign]: signing },
  signing: { [ship]: shipping, [sendBack]: writing },
  shipping: { [arrive]: sent, [leave]: sent },
  sent: { [restart]: writing, [leave]: writing },
};

export function useLetterScene() {
  const { state, send } = useStateMachine({ initial: writing, transitions });
  const [signedOn, setSignedOn] = useState<Date>();
  const [glance, setGlance] = useState<HelperGlance>(helperGlances.greeting);
  const isReducedMotion = useReducedMotion();
  const isAway = useRef(false);
  const playing = useRef<AnimationPlaybackControls>(undefined);
  const stopWaiting = useRef<() => void>(undefined);

  // Must stay above useAnimate, which freezes its animations mid-way on hide.
  useEffect(() => {
    isAway.current = false;
    return () => {
      isAway.current = true;
      playing.current?.complete();
      stopWaiting.current?.();
      send(leave);
    };
  }, [send]);

  const [scope, animate] = useAnimate<HTMLDivElement>();

  async function play(parts: ScenePart[]) {
    const { controls } = playScene(animate, parts, { onGlance: setGlance });
    playing.current = controls;
    // The controls never settle once the page hides.
    const pageHidden = new Promise<void>(resolve => {
      stopWaiting.current = resolve;
    });
    await Promise.race([controls, pageHidden]);
  }

  async function signLetter() {
    send(sign);
    setSignedOn(new Date());
    if (isReducedMotion) {
      await animate(part('mark'), { opacity: 1 }, { duration: 0 });
      return;
    }
    const desk = scope.current;
    desk
      .querySelector(part('mark'))
      ?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    await play(signingParts(desk));
  }

  async function returnLetter() {
    send(sendBack);
    await animate(
      part('mark'),
      { opacity: 0 },
      { duration: letterMotion.seconds.fade },
    );
  }

  async function shipLetter() {
    send(ship);
    const isWatched = !isReducedMotion && !isAway.current;
    if (isWatched) await play(shippingParts(scope.current));
    send(arrive);
  }

  return {
    scope,
    signedOn,
    glance,
    isSending: state === signing || state === shipping,
    isShipping: state === shipping,
    isSent: state === sent,
    signLetter,
    returnLetter,
    shipLetter,
    writeAnother: () => {
      send(restart);
    },
  };
}

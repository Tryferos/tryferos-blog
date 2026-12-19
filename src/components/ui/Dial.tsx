'use client';

import {
  bindDrag,
  createChange,
  css,
  definePrimitive,
  dragThreshold,
  live,
  type ChangeDetails,
} from '@ui-sdk/core';
import { stepFromKey, wrap } from '@ui-sdk/core/number';
import { createParts } from '@ui-sdk/react/primitive';
import { animateValue, type AnimationPlaybackControls } from 'motion/react';

import { dialInertia } from '@/data/motion.tokens';

type DialReason = 'drag' | 'keyboard' | 'item-press';

type DialCommit = { reason: DialReason; from: number; steps: number };

type DialOptions = {
  value?: number;
  defaultValue?: number;
  labels?: string[];
  onValueChange?: (value: number, details: ChangeDetails<DialReason>) => void;
  onValueCommit?: (value: number, commit: DialCommit) => void;
  onTick?: (steps: number) => void;
};

type DialState = {
  value: number;
  labels: string[];
  rotation: number;
  draft: number | null;
};

type DialMarkProps = { value: string; index: number };

type DialDrag = {
  from: number;
  isResting: boolean;
  stepDegrees: number;
  detentAt: (rotation: number) => number;
  onTurn: (rotation: number) => void;
  onDetent: (detent: number, steps: number, event?: Event) => void;
  onSettle: (rotation: number) => void;
  onPress: (angle: number, event: PointerEvent) => void;
};

const fullTurn = 360;
const halfTurn = 180;
const deadZonePixels = 12;
const flick = {
  smoothing: 0.6,
  heldMilliseconds: 80,
  minDegreesPerMillisecond: 0.25,
};
const stepsBySize = { small: 1, step: 1, large: 2 };
const dialKeys = [
  'ArrowUp',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'Home',
  'End',
  'PageUp',
  'PageDown',
];

function shortestTurn(degrees: number) {
  if (degrees > halfTurn) return degrees - fullTurn;
  if (degrees < -halfTurn) return degrees + fullTurn;
  return degrees;
}

function stepDegreesOf({ labels }: { labels: string[] }) {
  return fullTurn / Math.max(1, labels.length);
}

function restRotationOf(state: DialState) {
  const target = state.value * stepDegreesOf(state);
  return state.rotation + shortestTurn(target - (state.rotation % fullTurn));
}

function pointerAngle(el: HTMLElement, x: number, y: number) {
  const box = el.getBoundingClientRect();
  const fromCenterX = x - (box.left + box.width / 2);
  const fromCenterY = y - (box.top + box.height / 2);
  if (Math.hypot(fromCenterX, fromCenterY) < deadZonePixels) return undefined;
  return (Math.atan2(fromCenterX, -fromCenterY) * halfTurn) / Math.PI;
}

function dragDial(el: HTMLElement, down: PointerEvent, drag: DialDrag) {
  let spin: AnimationPlaybackControls | null = null;
  let rotation = drag.from;
  let detent = drag.detentAt(rotation);
  const downAngle = pointerAngle(el, down.clientX, down.clientY);
  let lastAngle = downAngle;
  let velocity = 0;
  let lastTime = down.timeStamp;
  let hasMoved = false;

  const follow = (next: number, event?: Event) => {
    drag.onTurn(next);
    const nextDetent = drag.detentAt(next);
    if (nextDetent === detent) return;
    const steps = Math.abs(nextDetent - detent);
    detent = nextDetent;
    drag.onDetent(nextDetent, steps, event);
  };

  const settle = (at: number) => {
    spin = null;
    drag.onSettle(at);
  };

  const stopDrag = bindDrag(el, down, {
    threshold: dragThreshold,
    onMove: ({ x, y, event }) => {
      const angle = pointerAngle(el, x, y);
      if (angle === undefined) return;
      const delta =
        lastAngle === undefined ? 0 : shortestTurn(angle - lastAngle);
      const elapsed = Math.max(1, event.timeStamp - lastTime);
      velocity =
        flick.smoothing * velocity + (1 - flick.smoothing) * (delta / elapsed);
      lastTime = event.timeStamp;
      lastAngle = angle;
      hasMoved = true;
      rotation += delta;
      follow(rotation, event);
    },
    onEnd: (event, canceled) => {
      const isPress = !hasMoved && drag.isResting && !canceled;
      if (isPress) {
        if (downAngle !== undefined) drag.onPress(downAngle, event);
        return;
      }
      const isHeld = event.timeStamp - lastTime > flick.heldMilliseconds;
      const speed = canceled || isHeld ? 0 : velocity;
      if (Math.abs(speed) <= flick.minDegreesPerMillisecond) {
        settle(rotation);
        return;
      }
      let latest = rotation;
      spin = animateValue<number>({
        type: 'inertia',
        keyframes: [rotation],
        velocity: speed * 1000,
        power: dialInertia.power,
        timeConstant: dialInertia.timeConstant,
        modifyTarget: next => drag.detentAt(next) * drag.stepDegrees,
        onUpdate: (next: number) => {
          latest = next;
          follow(next);
        },
        onComplete: () => {
          settle(latest);
        },
      });
    },
  });

  return () => {
    stopDrag();
    spin?.stop();
  };
}

const markAttrs = (state: DialState, index: number) => ({
  style: css({ '--dial-angle': `${String(index * stepDegreesOf(state))}deg` }),
  'data-active': index === state.value ? '' : undefined,
});

const sideOf = (value: number) => Math.sign(Math.round(value * 1000));

const labelAttrs = (state: DialState, index: number) => {
  const radians = (index * stepDegreesOf(state) * Math.PI) / halfTurn;
  return {
    ...markAttrs(state, index),
    style: css({
      '--dial-angle': `${String(index * stepDegreesOf(state))}deg`,
      '--dial-side-x': sideOf(Math.sin(radians)),
      '--dial-side-y': -sideOf(Math.cos(radians)),
    }),
  };
};

const dial = definePrimitive({
  name: 'dial',
  options: {
    value: 'number',
    defaultValue: 'number',
    labels: 'list',
    onValueChange: 'callback',
    onValueCommit: 'callback',
    onTick: 'callback',
  },
  controlled: ['value'],
  live: ['draft'],
  state: (options: DialOptions): DialState => {
    const value = options.value ?? options.defaultValue ?? 0;
    const labels = options.labels ?? [];
    return {
      value,
      labels,
      rotation: value * stepDegreesOf({ labels }),
      draft: null,
    };
  },
  sync: options => ({
    labels: options.labels ?? [],
    ...(options.value === undefined ? {} : { value: options.value }),
  }),
  api: context => {
    const { store } = context;
    const change = createChange(context);
    let stopDrag: (() => void) | undefined;
    context.onDestroy(() => {
      stopDrag?.();
    });

    const step = () => stepDegreesOf(store.get());
    const count = () => store.get().labels.length;
    const detentAt = (rotation: number) => Math.round(rotation / step());
    const tick = (steps: number) => {
      context.options().onTick?.(steps);
    };

    const turnBy = (
      steps: number,
      reason: 'keyboard' | 'item-press',
      event?: Event,
    ) => {
      const state = store.get();
      if (steps === 0) return;
      tick(Math.abs(steps));
      store.set({ rotation: restRotationOf(state) + steps * step() });
      const next = wrap(state.value + steps, 0, count());
      change('value', next, { reason, event });
      context.options().onValueCommit?.(next, {
        reason,
        from: state.value,
        steps: Math.abs(steps),
      });
    };

    const turnTo = (
      index: number,
      reason: 'keyboard' | 'item-press',
      event?: Event,
    ) => {
      const degrees = (index - store.get().value) * step();
      turnBy(Math.round(shortestTurn(degrees) / step()), reason, event);
    };

    return {
      setValue: (index: number) => {
        turnTo(index, 'item-press');
      },
      press: (index: number, event: Event) => {
        turnTo(index, 'item-press', event);
      },
      keydown(event: KeyboardEvent) {
        const move = stepFromKey(event);
        if (!move) return;
        event.preventDefault();
        if (move.bound === undefined) {
          turnBy(move.direction * stepsBySize[move.size], 'keyboard', event);
          return;
        }
        turnTo({ min: 0, max: count() - 1 }[move.bound], 'keyboard', event);
      },
      pointerdown(event: PointerEvent, el: HTMLElement) {
        if (event.button !== 0) return;
        stopDrag?.();
        const state = store.get();
        const isOnLabel =
          event.target instanceof Element &&
          event.target.closest('[data-slot="dial-label"]') !== null;
        const from = state.value;
        let travelled = 0;
        stopDrag = dragDial(el, event, {
          from: state.draft ?? restRotationOf(state),
          isResting: state.draft === null,
          stepDegrees: step(),
          detentAt,
          onTurn: draft => {
            store.set({ draft });
          },
          onDetent: (detent, steps, moveEvent) => {
            travelled += steps;
            tick(steps);
            change('value', wrap(detent, 0, count()), {
              reason: 'drag',
              event: moveEvent,
            });
          },
          onSettle: rotation => {
            store.set({ draft: null, rotation: detentAt(rotation) * step() });
            const to = wrap(detentAt(rotation), 0, count());
            if (to === from) return;
            context.options().onValueCommit?.(to, {
              reason: 'drag',
              from,
              steps: travelled,
            });
          },
          onPress: (angle, pressEvent) => {
            if (isOnLabel) return;
            turnTo(wrap(detentAt(angle), 0, count()), 'item-press', pressEvent);
          },
        });
      },
    };
  },
  agent: { actions: ['setValue'] },
  slots: slot => ({
    root: slot({
      role: 'slider',
      focus: 'tab-stop',
      keys: dialKeys,
      attrs: state => ({
        tabindex: '0',
        'aria-valuenow': String(state.value),
        'aria-valuemin': '0',
        'aria-valuemax': String(Math.max(0, state.labels.length - 1)),
        'aria-valuetext': state.labels[state.value],
        style: css({
          '--dial-rotation': `${String(restRotationOf(state))}deg`,
          '--dial-step': `${String(stepDegreesOf(state))}deg`,
        }),
      }),
      live: live(state => ({
        'data-dragging': state.draft === null ? undefined : '',
      })),
      on: {
        keydown: (event, { api }) => {
          api.keydown(event);
        },
        pointerdown: (event, { el, api }) => {
          if (el) api.pointerdown(event, el);
        },
      },
    }),
    tick: slot<DialMarkProps>({
      props: { value: 'string', index: 'number' },
      attrs: (state, part) => markAttrs(state, part.props.index),
    }),
    label: slot<DialMarkProps>({
      props: { value: 'string', index: 'number' },
      attrs: (state, part) => labelAttrs(state, part.props.index),
      on: {
        click: (event, { api, props }) => {
          api.press(props.index, event);
        },
      },
    }),
    well: slot({}),
    knob: slot({
      live: live(state => ({
        style:
          state.draft === null
            ? undefined
            : css({ '--dial-rotation': `${String(state.draft)}deg` }),
      })),
    }),
    indicator: slot({}),
  }),
});

const parts = createParts(dial, {
  root: 'div',
  tick: 'span',
  label: 'span',
  well: 'div',
  knob: 'div',
  indicator: 'span',
});

export const Dial = Object.assign(parts.Root, {
  Tick: parts.Tick,
  Label: parts.Label,
  Well: parts.Well,
  Knob: parts.Knob,
  Indicator: parts.Indicator,
});

import { createChange, css, definePrimitive, live } from '@ui-sdk/core';
import { stepFromKey, wrap } from '@ui-sdk/core/number';

import { dialStepsBySize } from '../data/style-dial';
import type {
  DialMarkProps,
  StyleDialOptions,
  StyleDialState,
} from '../types/style-dial.types';
import {
  playDialTicks,
  restRotationOf,
  shortestTurn,
  stepDegreesOf,
} from './dial';
import { dragDial } from './dial-drag';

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

const markAttrs = (state: StyleDialState, index: number) => ({
  style: css({ '--dial-angle': `${String(index * stepDegreesOf(state))}deg` }),
  'data-active': index === state.value ? '' : undefined,
});

export const styleDial = definePrimitive({
  name: 'style-dial',
  options: {
    value: 'number',
    defaultValue: 'number',
    labels: 'list',
    onValueChange: 'callback',
  },
  controlled: ['value'],
  live: ['draft'],
  state: (options: StyleDialOptions): StyleDialState => {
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

    const turnBy = (
      steps: number,
      reason: 'keyboard' | 'item-press',
      event?: Event,
    ) => {
      const state = store.get();
      const isStill = steps === 0;
      if (isStill) return;
      playDialTicks(Math.abs(steps));
      store.set({ rotation: restRotationOf(state) + steps * step() });
      change('value', wrap(state.value + steps, 0, count()), {
        reason,
        event,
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
          turnBy(
            move.direction * dialStepsBySize[move.size],
            'keyboard',
            event,
          );
          return;
        }
        const boundIndex = { min: 0, max: count() - 1 }[move.bound];
        turnTo(boundIndex, 'keyboard', event);
      },
      pointerdown(event: PointerEvent, el: HTMLElement) {
        const isPrimary = event.button === 0;
        if (!isPrimary) return;
        stopDrag?.();
        const state = store.get();
        stopDrag = dragDial(el, event, {
          from: state.draft ?? restRotationOf(state),
          isResting: state.draft === null,
          stepDegrees: step(),
          detentAt,
          onTurn: draft => {
            store.set({ draft });
          },
          onDetent: (detent, moveEvent) => {
            change('value', wrap(detent, 0, count()), {
              reason: 'drag',
              event: moveEvent,
            });
          },
          onSettle: rotation => {
            store.set({ draft: null, rotation: detentAt(rotation) * step() });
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
      attrs: (state, part) => markAttrs(state, part.props.index),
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

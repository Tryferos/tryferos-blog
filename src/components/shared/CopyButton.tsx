'use client';

import { IconCheck, IconCopy } from '@tabler/icons-react';
import { AnimatePresence, LazyMotion, domAnimation } from 'motion/react';
import * as m from 'motion/react-m';
import type { ReactNode } from 'react';
import { toast } from 'sonner';

import { IconButton } from '@/components/shared/IconButton';
import { Button } from '@/components/ui/Button';
import {
  copiedConfirmationMilliseconds,
  copyIconHidden,
  copyIconShown,
  copyIconTransition,
} from '@/data/motion.tokens';
import { analyticsEvents } from '@/data/analytics.events';
import { useStateMachine } from '@/hooks/useStateMachine';
import { track } from '@/lib/analytics';
import { playSound } from '@/lib/sounds';
import type { CopySource } from '@/types/analytics.types';
import type { StateMachine, Transitions } from '@/types/state-machine.types';
import { cn } from 'cn';

const copyStates = { idle: 'idle', copied: 'copied' } as const;
const copyEvents = { copy: 'copy', reset: 'reset' } as const;

type CopyState = (typeof copyStates)[keyof typeof copyStates];
type CopyEvent = (typeof copyEvents)[keyof typeof copyEvents];

const transitions: Transitions<CopyState, CopyEvent> = {
  idle: { [copyEvents.copy]: copyStates.copied },
  copied: {
    [copyEvents.copy]: copyStates.copied,
    [copyEvents.reset]: copyStates.idle,
  },
};

const copyMachine = {
  initial: copyStates.idle,
  transitions,
  timeouts: {
    copied: {
      milliseconds: copiedConfirmationMilliseconds,
      event: copyEvents.reset,
    },
  },
} satisfies StateMachine<CopyState, CopyEvent>;

type Props = { value: string; source: CopySource; children?: ReactNode };

export function CopyButton({ value, source, children }: Props) {
  const { state, send } = useStateMachine(copyMachine);
  const isCopied = state === copyStates.copied;
  const hasLabel = children !== undefined;

  const copy = () => {
    navigator.clipboard
      .writeText(value)
      .then(() => {
        send(copyEvents.copy);
        playSound('copied');
        track(analyticsEvents.contentCopied, { source });
      })
      .catch(() => toast.error('Couldn’t copy to the clipboard'));
  };

  return (
    <LazyMotion features={domAnimation} strict>
      {hasLabel ? (
        <Button variant="ghost" size="inline" onClick={copy}>
          {children}
          <CopyIcon
            isCopied={isCopied}
            className="opacity-0 transition-opacity group-hover/button:opacity-100 group-focus-visible/button:opacity-100 data-copied:opacity-100"
          />
        </Button>
      ) : (
        <IconButton
          variant="secondary"
          size="icon-xs"
          tooltip={isCopied ? 'Copied' : 'Copy'}
          onClick={copy}
        >
          <CopyIcon isCopied={isCopied} />
        </IconButton>
      )}
      <span aria-live="polite" className="sr-only">
        {isCopied ? 'Copied' : ''}
      </span>
    </LazyMotion>
  );
}

type CopyIconProps = { isCopied: boolean; className?: string };

function CopyIcon({ isCopied, className }: CopyIconProps) {
  return (
    <span
      aria-hidden
      data-icon="inline-end"
      data-copied={isCopied || undefined}
      className={cn('grid *:col-start-1 *:row-start-1', className)}
    >
      <AnimatePresence initial={false}>
        <m.span
          key={isCopied ? 'copied' : 'copy'}
          initial={copyIconHidden}
          animate={copyIconShown}
          exit={copyIconHidden}
          transition={copyIconTransition}
        >
          {isCopied ? <IconCheck /> : <IconCopy />}
        </m.span>
      </AnimatePresence>
    </span>
  );
}

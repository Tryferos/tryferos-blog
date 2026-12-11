'use client';

import { IconCheck, IconCopy } from '@tabler/icons-react';
import { AnimatePresence, LazyMotion, domAnimation } from 'motion/react';
import * as m from 'motion/react-m';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';

import { IconButton } from '@/components/shared/IconButton';
import { Button } from '@/components/ui/Button';
import {
  copiedConfirmationMilliseconds,
  copyIconHidden,
  copyIconShown,
  copyIconTransition,
} from '@/data/motion.tokens';
import { playSound } from '@/lib/sounds';
import { cn } from 'cn';

type Props = { value: string; children?: ReactNode };

export function CopyButton({ value, children }: Props) {
  const [isCopied, setIsCopied] = useState(false);
  const resetTimeout = useRef<ReturnType<typeof setTimeout>>(undefined);
  const hasLabel = children !== undefined;

  useEffect(
    () => () => {
      clearTimeout(resetTimeout.current);
    },
    [],
  );

  const copy = () => {
    navigator.clipboard
      .writeText(value)
      .then(() => {
        setIsCopied(true);
        playSound('copied');
        clearTimeout(resetTimeout.current);
        resetTimeout.current = setTimeout(() => {
          setIsCopied(false);
        }, copiedConfirmationMilliseconds);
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

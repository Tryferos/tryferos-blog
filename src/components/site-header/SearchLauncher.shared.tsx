'use client';

import { IconSearch } from '@tabler/icons-react';
import { useRouter } from 'next/navigation';
import { type ReactNode, useEffect, useState } from 'react';

import { Button } from '@/components/ui/Button';
import { Kbd } from '@/components/ui/Kbd';
import { useModLabel } from '@/hooks/useModLabel';
import { useModShortcut } from '@/hooks/useModShortcut';
import { onOpenSearch } from '@/lib/open-search';
import type { SearchControls } from '@/types/search.types';

const shortcutKey = 'k';

type Props = {
  label: string;
  onPrepare?: () => void;
  children: (controls: SearchControls) => ReactNode;
};

export function SearchLauncher({ label, onPrepare, children }: Props) {
  const [open, setOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const router = useRouter();
  useModShortcut(shortcutKey, () => {
    setHasOpened(true);
    setOpen(isOpen => !isOpen);
  });
  useEffect(
    () =>
      onOpenSearch(() => {
        setHasOpened(true);
        setOpen(true);
      }),
    [],
  );

  const goTo = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  return (
    <>
      <SearchLauncherTrigger
        label={label}
        onPrepare={onPrepare}
        onOpen={() => {
          setHasOpened(true);
          setOpen(true);
        }}
      />
      {hasOpened && children({ open, onOpenChange: setOpen, onSelect: goTo })}
    </>
  );
}

type SearchLauncherTriggerProps = {
  label: string;
  onOpen?: () => void;
  onPrepare?: () => void;
};

export function SearchLauncherTrigger({
  label,
  onOpen,
  onPrepare,
}: SearchLauncherTriggerProps) {
  const modLabel = useModLabel();
  return (
    <Button
      variant="field"
      size="field"
      onClick={onOpen}
      onPointerEnter={onPrepare}
      onFocus={onPrepare}
      className="ml-auto min-w-11 shrink basis-90"
    >
      <IconSearch />
      <span className="flex-1 truncate text-left max-sm:sr-only">{label}</span>
      {modLabel !== null && (
        <Kbd variant="raised" className="max-sm:hidden">
          {modLabel} {shortcutKey.toUpperCase()}
        </Kbd>
      )}
    </Button>
  );
}

'use client';

import { LayoutGroup, LazyMotion, domMax } from 'motion/react';
import * as m from 'motion/react-m';
import { type ReactNode, useId, useState } from 'react';

import { Separator } from '@/components/ui/Separator';
import { ToggleGroup } from '@/components/ui/ToggleGroup';
import {
  codeVersionHidden,
  codeVersionShown,
  codeVersionSwitchSeconds,
} from '@/data/motion.tokens';

import { SegmentedTrigger } from '../SegmentedTrigger.shared';
import type { Version } from '../../types/version-switch.types';

const versions = { before: 'before', after: 'after' } as const;

type Props = { caption: ReactNode; before: ReactNode; after: ReactNode };

export function VersionSwitch({ caption, before, after }: Props) {
  const [shownVersion, setShownVersion] = useState<Version>(versions.before);
  const isBeforeShown = shownVersion === versions.before;
  const switchId = useId();

  return (
    <LazyMotion features={domMax} strict>
      <figcaption className="flex items-center gap-2 px-4 py-2 text-sm text-muted-foreground">
        {caption}
        <ToggleGroup
          variant="segmented"
          size="sm"
          spacing={0.5}
          value={[shownVersion]}
          onValueChange={([version]) => {
            if (isVersion(version)) setShownVersion(version);
          }}
          aria-label="Show the code before or after the change"
          className="ms-auto"
        >
          <LayoutGroup id={switchId}>
            <SegmentedTrigger
              value={versions.before}
              isSelected={isBeforeShown}
            >
              Before
            </SegmentedTrigger>
            <SegmentedTrigger
              value={versions.after}
              isSelected={!isBeforeShown}
            >
              After
            </SegmentedTrigger>
          </LayoutGroup>
        </ToggleGroup>
      </figcaption>
      <Separator />
      <div className="grid">
        <VersionPane isShown={isBeforeShown}>{before}</VersionPane>
        <VersionPane isShown={!isBeforeShown}>{after}</VersionPane>
      </div>
    </LazyMotion>
  );
}

function isVersion(value: string | undefined): value is Version {
  return value === versions.before || value === versions.after;
}

type VersionPaneProps = { isShown: boolean; children: ReactNode };

function VersionPane({ isShown, children }: VersionPaneProps) {
  return (
    <m.div
      initial={false}
      animate={isShown ? codeVersionShown : codeVersionHidden}
      transition={{ duration: codeVersionSwitchSeconds }}
      inert={!isShown}
      aria-hidden={!isShown}
      className="col-start-1 row-start-1 grid"
    >
      {children}
    </m.div>
  );
}

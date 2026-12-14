'use client';

import { IconFileDiff, IconFileMinus, IconFilePlus } from '@tabler/icons-react';
import { LayoutGroup, LazyMotion, domMax } from 'motion/react';
import * as m from 'motion/react-m';
import { type ReactNode, useId, useState } from 'react';

import { Row } from '@/components/shared/Row';
import { Separator } from '@/components/ui/Separator';
import { ToggleGroup } from '@/components/ui/ToggleGroup';
import {
  codeVersionHidden,
  codeVersionShown,
  codeVersionSwitchSeconds,
} from '@/data/motion.tokens';

import { SegmentedTrigger } from '../SegmentedTrigger.shared';
import type { Version, VersionPanes } from '../../types/version-switch.types';

const versionTabs = [
  { version: 'before', label: 'Before', Icon: IconFileMinus },
  { version: 'changes', label: 'Changes', Icon: IconFileDiff },
  { version: 'after', label: 'After', Icon: IconFilePlus },
] as const satisfies { version: Version; label: string; Icon: unknown }[];

type Props = { caption: ReactNode; panes: VersionPanes };

export function VersionSwitch({ caption, panes }: Props) {
  const [shownVersion, setShownVersion] = useState<Version>('changes');
  const switchId = useId();

  return (
    <LazyMotion features={domMax} strict>
      <figcaption className="px-4 py-2 text-sm text-muted-foreground">
        <Row gap="sm" className="items-center">
          {caption}
          <ToggleGroup
            variant="segmented"
            size="sm"
            spacing={0.5}
            value={[shownVersion]}
            onValueChange={([version]) => {
              if (isVersion(version)) setShownVersion(version);
            }}
            aria-label="Show the code before, changed or after"
            className="ms-auto"
          >
            <LayoutGroup id={switchId}>
              {versionTabs.map(({ version, label, Icon }) => (
                <SegmentedTrigger
                  key={version}
                  value={version}
                  isSelected={version === shownVersion}
                  tooltip={label}
                >
                  <Icon aria-hidden className="-mx-px size-4" />
                </SegmentedTrigger>
              ))}
            </LayoutGroup>
          </ToggleGroup>
        </Row>
      </figcaption>
      <Separator />
      <div className="grid">
        {versionTabs.map(({ version }) => (
          <VersionPane key={version} isShown={version === shownVersion}>
            {panes[version]}
          </VersionPane>
        ))}
      </div>
    </LazyMotion>
  );
}

function isVersion(value: string | undefined): value is Version {
  return versionTabs.some(({ version }) => version === value);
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

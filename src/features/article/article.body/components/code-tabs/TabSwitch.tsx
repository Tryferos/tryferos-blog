'use client';

import { LayoutGroup, LazyMotion, domMax } from 'motion/react';
import Image from 'next/image';
import { useId, useState } from 'react';

import { Spacer } from '@/components/shared/Spacer';
import { ToggleGroup } from '@/components/ui/ToggleGroup';

import { SegmentedTrigger } from '../SegmentedTrigger.shared';
import type { Tab } from '../../types/tab-switch.types';

const logoSize = 16;

type Props = { tabs: Tab[] };

export function TabSwitch({ tabs }: Props) {
  const [firstTab] = tabs;
  const [shownLabel, setShownLabel] = useState(firstTab?.label);
  const shownTab = tabs.find(({ label }) => label === shownLabel);
  const switchId = useId();

  return (
    <LazyMotion features={domMax} strict>
      <div className="my-6">
        <ToggleGroup
          variant="segmented"
          size="sm"
          spacing={0.5}
          value={shownLabel === undefined ? [] : [shownLabel]}
          onValueChange={([label]) => {
            if (label !== undefined) setShownLabel(label);
          }}
          aria-label="Choose the linter"
        >
          <LayoutGroup id={switchId}>
            {tabs.map(({ label, logo }) => (
              <SegmentedTrigger
                key={label}
                value={label}
                isSelected={label === shownLabel}
              >
                <Image
                  src={logo}
                  alt=""
                  width={logoSize}
                  height={logoSize}
                  unoptimized
                  data-icon="inline-start"
                  className="object-contain"
                />
                {label}
              </SegmentedTrigger>
            ))}
          </LayoutGroup>
        </ToggleGroup>
        <Spacer size="sm" />
        <div className="*:first:my-0 *:last:my-0">{shownTab?.content}</div>
      </div>
    </LazyMotion>
  );
}

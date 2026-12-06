'use client';

import { LayoutGroup, LazyMotion, domMax } from 'motion/react';
import Image from 'next/image';
import { type ReactNode, useId, useState } from 'react';

import { ToggleGroup } from '@/components/ui/ToggleGroup';

import { SegmentedTrigger } from '../SegmentedTrigger.shared';

const logoSize = 16;

type Tab = { label: string; logo: string; content: ReactNode };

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
          className="mb-3"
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
        <div className="*:first:mt-0 *:last:mb-0">{shownTab?.content}</div>
      </div>
    </LazyMotion>
  );
}

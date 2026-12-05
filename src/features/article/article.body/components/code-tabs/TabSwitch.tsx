'use client';

import Image from 'next/image';
import { type ReactNode, useState } from 'react';

import { Button } from '@/components/ui/Button';

const logoSize = 18;

type Tab = { label: string; logo: string; content: ReactNode };

type Props = { tabs: Tab[] };

export function TabSwitch({ tabs }: Props) {
  const [firstTab] = tabs;
  const [shownLabel, setShownLabel] = useState(firstTab?.label);
  const shownTab = tabs.find(({ label }) => label === shownLabel);

  return (
    <div className="relative my-6">
      <div className="mb-3 flex gap-2 xl:absolute xl:top-0 xl:right-full xl:mr-4 xl:mb-0 xl:flex-col xl:items-end">
        {tabs.map(({ label, logo }) => {
          const isShown = label === shownLabel;
          return (
            <Button
              key={label}
              variant={isShown ? 'secondary' : 'ghost'}
              aria-pressed={isShown}
              onClick={() => {
                setShownLabel(label);
              }}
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
            </Button>
          );
        })}
      </div>
      <div className="*:first:mt-0 *:last:mb-0">{shownTab?.content}</div>
    </div>
  );
}

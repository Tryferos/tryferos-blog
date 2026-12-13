'use client';

import { IconRipple } from '@tabler/icons-react';
import { useState } from 'react';

import { Column } from '@/components/shared/Column';
import { ToggleGroup } from '@/components/ui/ToggleGroup';

import { Tide } from './Tide';

export function TasteFigure() {
  const [highlight, setHighlight] = useState<string[]>([]);

  return (
    <Column render={<figure />} gap="md">
      <figcaption className="sr-only">
        Taste is the same large sun in both scenes. High barriers to execution
        once hid most of it. As those barriers fall, the sun comes into view
        without growing.
      </figcaption>
      <ToggleGroup
        aria-label="Highlight a layer in both scenes"
        size="sm"
        value={highlight}
        onValueChange={setHighlight}
        className="mx-auto"
      >
        <ToggleGroup.Item value="taste">
          <span aria-hidden className="size-3 rounded-full bg-chart-1/70" />
          Taste
        </ToggleGroup.Item>
        <ToggleGroup.Item value="execution">
          <IconRipple aria-hidden />
          Barriers to execution
        </ToggleGroup.Item>
      </ToggleGroup>
      <div aria-hidden className="grid grid-cols-2 gap-5 sm:gap-8 sm:px-3">
        <Tide highlight={highlight} />
        <Tide isLow highlight={highlight} />
      </div>
    </Column>
  );
}

'use client';

import { useState } from 'react';

import { Eyebrow } from '@/components/shared/Eyebrow';
import { Grid } from '@/components/shared/Grid';
import { Spacer } from '@/components/shared/Spacer';
import { Popover } from '@/components/ui/Popover';
import type { SeparationShot } from '@/types/vocabulary.types';
import { cn } from 'cn';

import { useSongPlayer } from '../../hooks/useSongPlayer';
import { SeparationDial } from './SeparationDial';
import { SongList } from './SongList';

type Props = { shots: SeparationShot[] };

export function SeparationExplorer({ shots }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const { playingSrc, progress, toggle } = useSongPlayer();
  const active = shots[activeIndex];
  if (active === undefined) return null;

  return (
    <Grid gap="xl" className="items-center lg:grid-cols-2">
      <figure>
        <Eyebrow>{active.label}</Eyebrow>
        <Spacer size="sm" />
        <div className="grid place-items-center rounded-xl bg-muted px-5 py-14 md:px-8 lg:py-20">
          {shots.map((shot, index) => {
            const isActive = index === activeIndex;
            return (
              <Popover.Static
                key={shot.separation}
                className={cn(
                  'col-start-1 row-start-1 w-full max-w-sm',
                  !isActive && 'invisible',
                )}
              >
                <SongList
                  separation={shot.separation}
                  playingSrc={playingSrc}
                  progress={progress}
                  onToggle={toggle}
                />
              </Popover.Static>
            );
          })}
        </div>
      </figure>
      <div className="grid place-items-center max-lg:order-first">
        <SeparationDial
          separations={shots.map(shot => shot.separation)}
          activeIndex={activeIndex}
          onSelect={setActiveIndex}
        />
      </div>
    </Grid>
  );
}

import { Column } from '@/components/shared/Column';
import type { UiStyle } from '@/types/vocabulary.types';

import { nowPlaying } from '../../data/now-playing';
import { MusicPlayer } from './MusicPlayer';

type Props = { uiStyle: UiStyle; description: string };

export function UiStyleExample({ uiStyle, description }: Props) {
  return (
    <Column gap="md">
      <div className="grid place-items-center rounded-xl bg-muted px-5 py-10 md:px-8 lg:py-14">
        <div
          inert
          className="w-full max-w-80 overflow-hidden rounded-4xl border-8 border-foreground shadow-xl"
        >
          <span className="sr-only">
            {nowPlaying.title} by {nowPlaying.artist}, now playing in a music
            app.
          </span>
          <div aria-hidden>
            <MusicPlayer uiStyle={uiStyle} />
          </div>
        </div>
      </div>
      <p className="text-sm leading-relaxed text-prose">{description}</p>
    </Column>
  );
}

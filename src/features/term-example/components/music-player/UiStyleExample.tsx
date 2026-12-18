import type { UiStyle } from '@/types/vocabulary.types';

import { nowPlaying } from '../../data/now-playing';
import { MusicPlayer } from './MusicPlayer';

type Props = { uiStyle: UiStyle };

export function UiStyleExample({ uiStyle }: Props) {
  return (
    <div className="grid place-items-center rounded-xl bg-muted px-5 py-10 md:px-8 lg:py-14">
      <div
        inert
        className="w-full max-w-80 overflow-hidden rounded-4xl border-6 border-foreground shadow-xl"
      >
        <span className="sr-only">
          {nowPlaying.title} by {nowPlaying.artist}, now playing in a music app.
        </span>
        <div aria-hidden>
          <MusicPlayer uiStyle={uiStyle} />
        </div>
      </div>
    </div>
  );
}

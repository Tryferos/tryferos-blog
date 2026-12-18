import Image from 'next/image';

import { nowPlaying } from '../../data/now-playing';

export function CoverArt() {
  return (
    <div data-part="cover-frame">
      <div data-part="cover">
        <Image
          data-part="cover-image"
          src={nowPlaying.cover}
          alt=""
          fill
          sizes="20rem"
          className="object-cover"
        />
      </div>
    </div>
  );
}

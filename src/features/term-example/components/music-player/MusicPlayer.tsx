import {
  IconAntennaBars5,
  IconArrowsShuffle,
  IconBattery3,
  IconChevronDown,
  IconDevices,
  IconDots,
  IconHeartFilled,
  IconMicrophone2,
  IconPlayerPauseFilled,
  IconPlayerSkipBackFilled,
  IconPlayerSkipForwardFilled,
  IconPlaylist,
  IconRepeat,
  IconVolume,
  IconVolume3,
  IconWifi,
} from '@tabler/icons-react';

import { Column } from '@/components/shared/Column';
import { Row } from '@/components/shared/Row';
import type { UiStyle } from '@/types/vocabulary.types';

import { nowPlaying } from '../../data/now-playing';
import { CoverArt } from './CoverArt';
import { Meter } from './Meter';

type Props = { uiStyle: UiStyle };

export function MusicPlayer({ uiStyle }: Props) {
  return (
    <div className="music-player" data-ui-style={uiStyle}>
      <Column gap="sm">
        <Row data-part="status" className="items-center justify-between">
          9:41
          <Row gap="xs" className="items-center">
            <IconAntennaBars5 className="size-3.5" />
            <IconWifi className="size-3.5" />
            <IconBattery3 className="size-4" />
          </Row>
        </Row>
        <Row data-part="bar" className="items-center justify-between">
          <span data-part="bar-button">
            <IconChevronDown className="size-5" />
          </span>
          <Column className="items-center">
            <span data-part="bar-caption">Playing from</span>
            <span data-part="bar-title">{nowPlaying.playlist}</span>
          </Column>
          <span data-part="bar-button">
            <IconDots className="size-5" />
          </span>
        </Row>
      </Column>
      <CoverArt />
      <Column data-part="panel" gap="md">
        <Row gap="sm" className="items-end justify-between">
          <Column gap="xs" className="min-w-0">
            <span data-part="title">{nowPlaying.title}</span>
            <span data-part="artist">{nowPlaying.artist}</span>
          </Column>
          <span data-part="like">
            <IconHeartFilled className="size-5" />
          </span>
        </Row>
        <Column gap="sm">
          <Meter percent={nowPlaying.progress} />
          <Row data-part="time" className="justify-between">
            <span>{nowPlaying.elapsed}</span>
            <span>{nowPlaying.duration}</span>
          </Row>
        </Column>
        <Row className="items-center justify-between">
          <span data-part="minor">
            <IconArrowsShuffle className="size-4" />
          </span>
          <span data-part="control">
            <IconPlayerSkipBackFilled className="size-5" />
          </span>
          <span data-part="play">
            <IconPlayerPauseFilled className="size-6" />
          </span>
          <span data-part="control">
            <IconPlayerSkipForwardFilled className="size-5" />
          </span>
          <span data-part="minor">
            <IconRepeat className="size-4" />
          </span>
        </Row>
      </Column>
      <Row data-part="extras" gap="sm" className="items-center">
        <IconVolume3 className="size-4 shrink-0" />
        <Meter percent={nowPlaying.volume} />
        <IconVolume className="size-4 shrink-0" />
      </Row>
      <Row data-part="extras" className="justify-between">
        <IconDevices className="size-5" />
        <IconMicrophone2 className="size-5" />
        <IconPlaylist className="size-5" />
      </Row>
    </div>
  );
}

import {
  IconPlayerPauseFilled,
  IconPlayerPlayFilled,
  IconRotateClockwise,
  IconVolume,
  IconVolumeOff,
} from '@tabler/icons-react';

import type { MotionValue } from 'motion/react';

import { IconButton } from '@/components/shared/IconButton';
import { Row } from '@/components/shared/Row';
import { playbackStatuses } from '@/data/playback.statuses';
import { playSound } from '@/lib/sounds';
import type { PlaybackStatus } from '@/types/reward-scene.types';

import { SceneExampleTimer } from './SceneExampleTimer';

type Props = {
  label: string;
  status: PlaybackStatus;
  elapsedSeconds: MotionValue<number>;
  isReducedMotion: boolean;
  isMuted: boolean;
  onPlay: () => void;
  onPause: () => void;
  onRestart: () => void;
  onToggleMute: () => void;
};

export function SceneExamplePlayback({
  label,
  status,
  elapsedSeconds,
  isReducedMotion,
  isMuted,
  onPlay,
  onPause,
  onRestart,
  onToggleMute,
}: Props) {
  const isPlaying = status === playbackStatuses.playing;
  const isPlayDisabled = isReducedMotion && !isPlaying;

  function press(action: () => void) {
    if (!isMuted) playSound('playbackPressed');
    action();
  }

  return (
    <fieldset
      className="scene-playback self-center"
      aria-label={`${label} playback`}
    >
      <Row gap="sm" className="items-center">
        <IconButton
          tooltip={isPlaying ? 'Pause' : 'Play'}
          variant="playback"
          size="icon-playback"
          data-part="play"
          data-engaged={isPlaying}
          disabled={isPlayDisabled}
          onClick={() => {
            press(isPlaying ? onPause : onPlay);
          }}
        >
          {isPlaying ? <IconPlayerPauseFilled /> : <IconPlayerPlayFilled />}
        </IconButton>
        <IconButton
          tooltip="Restart"
          variant="playback"
          size="icon-playback"
          disabled={isReducedMotion}
          onClick={() => {
            press(onRestart);
          }}
        >
          <IconRotateClockwise />
        </IconButton>
        <SceneExampleTimer elapsedSeconds={elapsedSeconds} />
        <IconButton
          tooltip={isMuted ? 'Unmute' : 'Mute'}
          variant="playback"
          size="icon-playback"
          aria-pressed={isMuted}
          onClick={() => {
            if (isMuted) playSound('playbackPressed');
            onToggleMute();
          }}
        >
          {isMuted ? <IconVolumeOff /> : <IconVolume />}
        </IconButton>
      </Row>
    </fieldset>
  );
}

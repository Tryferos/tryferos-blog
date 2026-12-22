import {
  IconCopy,
  IconPlayerPause,
  IconPlayerPlay,
  IconPlayerTrackPrev,
} from '@tabler/icons-react';
import { toast } from 'sonner';

import { Column } from '@/components/shared/Column';
import { IconButton } from '@/components/shared/IconButton';
import { Row } from '@/components/shared/Row';
import { Button } from '@/components/ui/Button';
import { Slider } from '@/components/ui/Slider';
import { ToggleGroup } from '@/components/ui/ToggleGroup';
import type { createScenePlayer } from '../lib/scene-player';
import { describeChanges } from '../lib/tuning';
import type { SceneSnapshot } from '../types/scene-player.types';

const speeds = ['0.1', '0.25', '0.5', '1'];
const framesPerSecond = 60;
const shownDecimals = 2;

type Props = {
  scene: SceneSnapshot;
  player: ReturnType<typeof createScenePlayer>;
  tuning: Record<string, number>;
};

export function PlaybackBar({ scene, player, tuning }: Props) {
  const { seconds, duration, speed, isPlaying, phases } = scene;
  const changes = describeChanges(tuning);
  const activePhase = phases.findLast(({ start }) => start <= seconds);

  function copyChanges() {
    navigator.clipboard
      .writeText(changes.join('\n'))
      .then(() => toast.success('Changed values copied'))
      .catch(() => toast.error('Couldn’t copy to the clipboard'));
  }

  return (
    <div className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-3xl rounded-xl border bg-popover p-3 text-popover-foreground shadow-lg">
      <Column gap="sm">
        <Row gap="sm" className="items-center">
          <IconButton
            variant="ghost"
            tooltip="Back to start"
            onClick={() => {
              player.seek(0);
            }}
          >
            <IconPlayerTrackPrev />
          </IconButton>
          <IconButton
            tooltip={isPlaying ? 'Pause' : 'Play'}
            onClick={isPlaying ? player.pause : player.play}
          >
            {isPlaying ? <IconPlayerPause /> : <IconPlayerPlay />}
          </IconButton>
          <Slider
            aria-label="Playhead"
            value={[seconds]}
            max={duration}
            step={1 / framesPerSecond}
            onValueChange={value => {
              player.pause();
              const [time] = [value].flat();
              if (time !== undefined) player.seek(time);
            }}
          />
          <span className="shrink-0 font-mono text-xs tabular-nums">
            {seconds.toFixed(shownDecimals)} / {duration.toFixed(shownDecimals)}
            s
          </span>
        </Row>
        <Row gap="sm" wrap className="items-center justify-between">
          <Row gap="xs" wrap>
            {phases.map(({ name, start }) => (
              <Button
                key={name}
                size="sm"
                variant={name === activePhase?.name ? 'secondary' : 'ghost'}
                onClick={() => {
                  player.seek(start);
                }}
              >
                {name}
              </Button>
            ))}
          </Row>
          <Row gap="sm" className="items-center">
            {changes.length > 0 && (
              <Button size="sm" variant="outline" onClick={copyChanges}>
                <IconCopy aria-hidden data-icon="inline-start" />
                Copy {changes.length} changed
              </Button>
            )}
            <ToggleGroup
              aria-label="Speed"
              variant="segmented"
              size="sm"
              value={[String(speed)]}
              onValueChange={([picked]) => {
                if (picked !== undefined) player.changeSpeed(Number(picked));
              }}
            >
              {speeds.map(option => (
                <ToggleGroup.Item key={option} value={option}>
                  {option}×
                </ToggleGroup.Item>
              ))}
            </ToggleGroup>
          </Row>
        </Row>
      </Column>
    </div>
  );
}

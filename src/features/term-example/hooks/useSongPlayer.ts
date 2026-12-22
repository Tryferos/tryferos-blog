'use client';

import { Howl } from 'howler';
import { useEffect, useRef, useState } from 'react';

import { logger } from '@/lib/logger';
import type { SongProgress } from '@/types/vocabulary.types';

import { songVolume } from '../data/songs';

export function useSongPlayer() {
  const [playingSrc, setPlayingSrc] = useState<string | null>(null);
  const [progress, setProgress] = useState<SongProgress>({});
  const players = useRef(new Map<string, Howl>());
  const progressFrame = useRef(0);

  useEffect(() => {
    const loaded = players.current;
    return () => {
      cancelAnimationFrame(progressFrame.current);
      for (const player of loaded.values()) player.unload();
    };
  }, []);

  const trackProgress = (src: string, player: Howl) => {
    const update = () => {
      const duration = player.duration();
      const hasDuration = duration > 0;
      if (hasDuration)
        setProgress(previous => ({
          ...previous,
          [src]: player.seek() / duration,
        }));
      progressFrame.current = requestAnimationFrame(update);
    };
    update();
  };

  const clearPlaying = () => {
    cancelAnimationFrame(progressFrame.current);
    setPlayingSrc(null);
  };

  const resetProgress = (src: string) => {
    setProgress(previous => ({ ...previous, [src]: 0 }));
  };

  const playerFor = (src: string) => {
    const existing = players.current.get(src);
    if (existing) return existing;
    const player = new Howl({
      src: [src],
      html5: true,
      volume: songVolume,
      onend: () => {
        clearPlaying();
        resetProgress(src);
      },
      onloaderror: (_id, error) => {
        logger.warn(`Couldn’t load ${src}`, error);
        clearPlaying();
      },
    });
    players.current.set(src, player);
    return player;
  };

  const toggle = (src: string) => {
    const current =
      playingSrc === null ? undefined : players.current.get(playingSrc);
    const isSameSong = playingSrc === src;
    if (isSameSong) {
      current?.pause();
      clearPlaying();
      return;
    }
    current?.stop();
    cancelAnimationFrame(progressFrame.current);
    if (playingSrc !== null) resetProgress(playingSrc);
    const player = playerFor(src);
    player.play();
    setPlayingSrc(src);
    trackProgress(src, player);
  };

  return { playingSrc, progress, toggle };
}

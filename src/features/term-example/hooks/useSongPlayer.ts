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

  useEffect(() => {
    const loaded = players.current;
    return () => {
      for (const player of loaded.values()) player.unload();
    };
  }, []);

  useEffect(() => {
    const player =
      playingSrc === null ? undefined : players.current.get(playingSrc);
    let frame = 0;
    const update = () => {
      if (playingSrc === null || player === undefined) return;
      const duration = player.duration();
      const hasDuration = duration > 0;
      if (hasDuration)
        setProgress(previous => ({
          ...previous,
          [playingSrc]: player.seek() / duration,
        }));
      frame = requestAnimationFrame(update);
    };
    update();
    return () => {
      cancelAnimationFrame(frame);
    };
  }, [playingSrc]);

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
        setPlayingSrc(null);
        resetProgress(src);
      },
      onloaderror: (_id, error) => {
        logger.warn(`Couldn’t load ${src}`, error);
        setPlayingSrc(null);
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
      setPlayingSrc(null);
      return;
    }
    current?.stop();
    if (playingSrc !== null) resetProgress(playingSrc);
    playerFor(src).play();
    setPlayingSrc(src);
  };

  return { playingSrc, progress, toggle };
}

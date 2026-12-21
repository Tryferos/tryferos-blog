'use client';

import { Howl } from 'howler';
import { useEffect, useRef, useState } from 'react';

import { logger } from '@/lib/logger';

import { songVolume } from '../data/songs';

export function useSongPlayer() {
  const [playingSrc, setPlayingSrc] = useState<string | null>(null);
  const players = useRef(new Map<string, Howl>());

  useEffect(() => {
    const loaded = players.current;
    return () => {
      for (const player of loaded.values()) player.unload();
    };
  }, []);

  const playerFor = (src: string) => {
    const existing = players.current.get(src);
    if (existing) return existing;
    const player = new Howl({
      src: [src],
      html5: true,
      volume: songVolume,
      onend: () => {
        setPlayingSrc(null);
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
    playerFor(src).play();
    setPlayingSrc(src);
  };

  return { playingSrc, toggle };
}

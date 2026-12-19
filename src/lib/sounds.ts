import { Howl, Howler } from 'howler';
import type { SoundFile } from '../types/sounds.types';
import { logger } from '@/lib/logger';

const sounds = {
  mascotExcited: 'notification/popup',
  themeChanged: 'notification/popup',
  copied: 'notification/success',
  viewChanged: 'ui/button_squishy',
  playbackPressed: 'ui/button_squishy',
  dialTick: 'ui/keystroke_medium',
  orderSuccess: 'ui/success_chime',
  confettiPop: 'ui/pop_open',
} as const;

const volume = 0.15;
const players = new Map<SoundFile, Promise<Howl>>();

async function createPlayer(file: SoundFile) {
  const { fetchSoundBlob } = await import('react-sounds');
  const blob = await fetchSoundBlob(file);
  return new Howl({
    src: [URL.createObjectURL(blob)],
    format: ['mp3'],
    volume,
  });
}

function loadPlayer(file: SoundFile) {
  const player = createPlayer(file);
  players.set(file, player);
  player.catch(() => players.delete(file));
  return player;
}

function getPlayer(file: SoundFile) {
  return players.get(file) ?? loadPlayer(file);
}

export function preloadSounds() {
  Howler.autoSuspend = false;
  for (const file of Object.values(sounds)) void getPlayer(file);
}

export function playSound(sound: keyof typeof sounds) {
  getPlayer(sounds[sound])
    .then(player => player.play())
    .catch((error: unknown) => {
      logger.warn(`Couldn’t play the ${sound} sound`, error);
    });
}

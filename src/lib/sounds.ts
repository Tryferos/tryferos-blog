import { Howl, Howler } from 'howler';
import { fetchSoundBlob } from 'react-sounds';
import type { SoundFile } from '../types/sounds.types';

const sounds = {
  themeChanged: 'notification/popup',
  copied: 'notification/success',
  viewChanged: 'ui/button_squishy',
} as const;

const volume = 0.15;
const players = new Map<SoundFile, Promise<Howl>>();

function loadPlayer(file: SoundFile) {
  const player = fetchSoundBlob(file).then(
    blob =>
      new Howl({ src: [URL.createObjectURL(blob)], format: ['mp3'], volume }),
  );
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
    .catch(() => null);
}

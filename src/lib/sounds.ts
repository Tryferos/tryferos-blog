import {
  playSound as playLibrarySound,
  preloadSounds as preloadLibrarySounds,
} from 'react-sounds';

const sounds = {
  themeChanged: 'notification/popup',
  copied: 'notification/success',
} as const;

const volume = 0.15;

export function preloadSounds() {
  preloadLibrarySounds(Object.values(sounds)).catch(() => null);
}

export function playSound(sound: keyof typeof sounds) {
  playLibrarySound(sounds[sound], { volume }).catch(() => null);
}

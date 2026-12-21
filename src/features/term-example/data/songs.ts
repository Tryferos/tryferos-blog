export const songVolume = 0.2;

const assetsPath = '/vocabulary/music-player';

export const songs = [
  {
    title: 'Night Swim',
    artist: 'Marlow Vale',
    duration: '0:45',
    cover: `${assetsPath}/night-swim-cover.webp`,
    audio: `${assetsPath}/night-swim.mp3`,
    accent: 'var(--color-song-accent-1)',
    waveform: '45565565555677774795',
  },
  {
    title: 'Paper Lanterns',
    artist: 'The Quiet Hours',
    duration: '0:20',
    cover: `${assetsPath}/paper-lanterns-cover.webp`,
    audio: `${assetsPath}/paper-lanterns.mp3`,
    accent: 'var(--color-song-accent-2)',
    waveform: '67767854574378868961',
  },
  {
    title: 'Low Tide',
    artist: 'Juno Park',
    duration: '0:50',
    cover: `${assetsPath}/low-tide-cover.webp`,
    audio: `${assetsPath}/low-tide.mp3`,
    accent: 'var(--color-song-accent-3)',
    waveform: '46649965598865987486',
  },
];

import type { Term } from '@/types/vocabulary.types';

export const audioTerms: Term[] = [
  {
    id: 'audio-spatial-audio-hrtf',
    name: 'Spatial audio and HRTF',
    meaning:
      'HRTFs mimic how the head and ears shape sound from different directions.',
  },
  {
    name: 'Distance attenuation / falloff',
    meaning: 'Set how quickly sound fades with distance.',
  },
  {
    id: 'audio-occlusion-obstruction',
    name: 'Occlusion vs obstruction',
    meaning:
      'A barrier can block direct sound alone or also muffle reflected sound.',
  },
  {
    id: 'audio-reverb-zones-convolution-reverb',
    name: 'Reverb zones vs convolution',
    meaning:
      'Zones set reverb by location. Convolution recreates a recorded acoustic response.',
  },
  {
    name: 'Doppler effect',
    meaning: 'Pitch rises as a sound approaches and falls as it moves away.',
  },
  {
    name: 'Ambience beds',
    meaning: 'Continuous background sound layers that set a place.',
  },
  {
    id: 'audio-randomized-variation-pitch-volume',
    name: 'Sample variation',
    meaning: 'Rotate recordings and vary pitch or volume slightly.',
  },
  {
    name: 'Surface-dependent footsteps',
    meaning: 'Match each footstep sound to the surface underfoot.',
  },
  {
    name: 'Mix buses and ducking',
    meaning:
      'Route sounds through a shared channel and lower one group when another plays.',
  },
  {
    name: 'Seamless loop vs one-shot',
    meaning:
      'A loop repeats without a click or gap. A one-shot plays once per trigger, like a door latch.',
  },
  {
    name: 'Music stinger',
    meaning: 'A short musical cue marks an event, like a victory chord.',
  },
  {
    name: 'Adaptive / dynamic music',
    meaning: 'Change musical layers or sections as the action changes.',
  },
  {
    id: 'audio-sound-priority-voice-limiting',
    name: 'Voice limiting and priority',
    meaning:
      'When too many sounds play at once, keep the most important ones audible.',
  },
  {
    name: 'Audio LOD',
    meaning: 'Simplify distant sounds or track their playback silently.',
  },
];

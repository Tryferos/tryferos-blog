import type { Term } from '@/types/vocabulary.types';

export const audioTerms: Term[] = [
  {
    id: 'audio-spatial-audio-hrtf',
    name: 'Spatial audio and HRTF',
    meaning:
      'Spatial audio places sound around the listener. Head-related transfer functions model how the head and ears filter sound from each direction.',
  },
  {
    name: 'Distance attenuation / falloff',
    meaning:
      'Set how quickly sound fades with distance. Keep a nearby footstep clear and a distant one barely audible.',
  },
  {
    id: 'audio-occlusion-obstruction',
    name: 'Occlusion vs obstruction',
    meaning:
      'Describe what a barrier blocks. A pillar may obstruct the direct path while a closed room muffles reflected sound too. Engines use different labels.',
  },
  {
    id: 'audio-reverb-zones-convolution-reverb',
    name: 'Reverb zones vs convolution',
    meaning:
      'A zone determines where a reverberant tail applies. Convolution recreates a response using a recorded or designed impulse.',
  },
  {
    name: 'Doppler effect',
    meaning:
      'Relative motion along the line of sight shifts sound higher on approach and lower on departure.',
  },
  {
    name: 'Ambience beds',
    meaning: 'Continuous background sound layers that set a place.',
  },
  {
    id: 'audio-randomized-variation-pitch-volume',
    name: 'Sample variation',
    meaning:
      'Rotate recordings and vary pitch or volume slightly. Avoid immediate repeats while keeping critical cues recognisable.',
  },
  {
    name: 'Surface-dependent footsteps',
    meaning:
      'Select a footstep sound at ground contact using the surface under that foot, like gravel, wood or water.',
  },
  {
    name: 'Mix buses and ducking',
    meaning:
      'Route sounds into groups such as music and speech. Duck the music while dialogue plays, then bring it back smoothly.',
  },
  {
    name: 'Seamless loop vs one-shot',
    meaning:
      'A loop repeats without a click or gap. A one-shot plays once per trigger, like a door latch.',
  },
  {
    name: 'Music stinger',
    meaning:
      'A short musical accent signals an event, like a victory chord that lands on the next beat.',
  },
  {
    name: 'Adaptive / dynamic music',
    meaning:
      'Add layers as tension rises or switch between musical sections at a beat or bar boundary.',
  },
  {
    id: 'audio-sound-priority-voice-limiting',
    name: 'Voice limiting and priority',
    meaning:
      'A voice limit caps simultaneous playback. Priority helps choose which sounds stay audible, stop or continue silently.',
  },
  {
    name: 'Audio LOD',
    meaning:
      'Reduce processing for distant or less important sounds, or keep playback time advancing silently in a virtual voice.',
  },
];

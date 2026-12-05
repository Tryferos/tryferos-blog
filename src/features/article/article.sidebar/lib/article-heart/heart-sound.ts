import { randomFraction } from './heart-random';
import { heartsToFill } from '@/data/article-hearts.config';

const semitonesPerOctave = 12;
const scale = { root: 0, second: 2, third: 4, fifth: 7, sixth: 9 };
const octaveUp = (semitones: number) => semitones + semitonesPerOctave;

const tuning = {
  pentatonic: [
    scale.root,
    scale.second,
    scale.third,
    scale.fifth,
    scale.sixth,
    octaveUp(scale.root),
    octaveUp(scale.second),
    octaveUp(scale.third),
    octaveUp(scale.fifth),
  ],
  burstChord: [
    octaveUp(scale.root),
    octaveUp(scale.third),
    octaveUp(scale.fifth),
    octaveUp(octaveUp(scale.root)),
  ],
  baseFrequency: 392,
  octave: 2,
  silence: 0.0001,
  attackSeconds: 0.008,
  glideSeconds: 0.06,
  defaultGlide: 1.25,
  releaseSeconds: 0.02,
};

const tap = {
  baseSeconds: 0.12,
  growthSeconds: 0.12,
  volume: 0.06,
  brightness: 0.5,
  baseGlide: 1.1,
  glideGrowth: 0.25,
};

const burst = {
  delaySeconds: 0.05,
  noteGapSeconds: 0.045,
  noteSeconds: 0.3,
  volume: 0.04,
  brightness: 0.4,
};

const pop = {
  seconds: 0.12,
  decayPower: 3,
  filterFrequency: 1600,
  volume: 0.12,
  noiseSpan: 2,
};

const suspendedState: AudioContextState = 'suspended';
let context: AudioContext | null = null;

type Tone = {
  frequency: number;
  start: number;
  duration: number;
  volume: number;
  brightness?: number;
  glide?: number;
};

export function playHeartTap(level: number) {
  const ctx = audio();
  if (!ctx) return;
  const progress = Math.min(level, heartsToFill) / heartsToFill;
  const lastStep = tuning.pentatonic.length - 1;
  const step = tuning.pentatonic[Math.min(level, lastStep)] ?? 0;
  playTone(ctx, {
    frequency: frequencyOf(step),
    start: ctx.currentTime,
    duration: tap.baseSeconds + progress * tap.growthSeconds,
    volume: tap.volume,
    brightness: progress * tap.brightness,
    glide: tap.baseGlide + progress * tap.glideGrowth,
  });
}

export function playHeartBurst() {
  const ctx = audio();
  if (!ctx) return;
  const start = ctx.currentTime + burst.delaySeconds;
  playPop(ctx, start);
  tuning.burstChord.forEach((step, index) => {
    playTone(ctx, {
      frequency: frequencyOf(step),
      start: start + index * burst.noteGapSeconds,
      duration: burst.noteSeconds,
      volume: burst.volume,
      brightness: burst.brightness,
    });
  });
}

function audio() {
  if (!('AudioContext' in window)) return null;
  context ??= new AudioContext();
  const isSuspended = context.state === suspendedState;
  if (isSuspended) void context.resume();
  return context;
}

function frequencyOf(step: number) {
  return tuning.baseFrequency * tuning.octave ** (step / semitonesPerOctave);
}

function voice(
  ctx: AudioContext,
  type: OscillatorType,
  tone: Tone & { output: AudioNode },
) {
  const oscillator = ctx.createOscillator();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(tone.frequency, tone.start);
  oscillator.frequency.exponentialRampToValueAtTime(
    tone.frequency * (tone.glide ?? tuning.defaultGlide),
    tone.start + tuning.glideSeconds,
  );
  oscillator.connect(tone.output);
  oscillator.start(tone.start);
  oscillator.stop(tone.start + tone.duration + tuning.releaseSeconds);
}

function playTone(ctx: AudioContext, settings: Tone) {
  const { start, duration, volume, brightness = 0 } = settings;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(tuning.silence, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + tuning.attackSeconds);
  gain.gain.exponentialRampToValueAtTime(tuning.silence, start + duration);
  gain.connect(ctx.destination);
  voice(ctx, 'sine', { ...settings, output: gain });
  const hasOvertone = brightness > 0;
  if (!hasOvertone) return;

  const overtone = ctx.createGain();
  overtone.gain.value = brightness;
  overtone.connect(gain);
  voice(ctx, 'triangle', {
    ...settings,
    frequency: settings.frequency * tuning.octave,
    output: overtone,
  });
}

function playPop(ctx: AudioContext, start: number) {
  const length = Math.floor(ctx.sampleRate * pop.seconds);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let index = 0; index < length; index++) {
    const noise = randomFraction() * pop.noiseSpan - 1;
    samples[index] = noise * (1 - index / length) ** pop.decayPower;
  }

  const source = ctx.createBufferSource();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  source.buffer = buffer;
  filter.type = 'bandpass';
  filter.frequency.value = pop.filterFrequency;
  gain.gain.value = pop.volume;
  source.connect(filter).connect(gain).connect(ctx.destination);
  source.start(start);
}

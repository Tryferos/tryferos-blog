const suspendedState: AudioContextState = 'suspended';
const notes = {
  g6: 1568,
  c7: 2093,
  a6: 1760,
  e7: 2637,
  d7: 2349,
  g7: 3136,
};
const sparkle = {
  gapSeconds: 0.05,
  attackSeconds: 0.006,
  decaySeconds: 0.35,
  volume: 0.025,
  silence: 0.0001,
};

let context: AudioContext | null = null;

export function primeSparkle() {
  const canPlayAudio = 'AudioContext' in window;
  if (!canPlayAudio) return null;
  context ??= new AudioContext();
  const isSuspended = context.state === suspendedState;
  if (isSuspended) void context.resume();
  return context;
}

export function playSparkle() {
  const ctx = primeSparkle();
  if (!ctx) return;
  Object.values(notes).forEach((frequency, index) => {
    const start = ctx.currentTime + index * sparkle.gapSeconds;
    const end = start + sparkle.decaySeconds;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(sparkle.silence, start);
    gain.gain.exponentialRampToValueAtTime(
      sparkle.volume,
      start + sparkle.attackSeconds,
    );
    gain.gain.exponentialRampToValueAtTime(sparkle.silence, end);
    oscillator.connect(gain).connect(ctx.destination);
    oscillator.start(start);
    oscillator.stop(end);
  });
}

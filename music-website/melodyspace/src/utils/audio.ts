// Web Audio API synthesizer for the Interactive Practice Room and lesson demonstrations

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!sharedAudioCtx) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioCtx) {
      sharedAudioCtx = new AudioCtx();
    }
  }
  if (sharedAudioCtx && sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

export function playPianoNote(frequency: number, durationSeconds = 1.1, volume = 0.28): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0.0001, now);
  masterGain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
  masterGain.gain.exponentialRampToValueAtTime(volume * 0.45, now + 0.25);
  masterGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSeconds);

  // Warm electric-acoustic piano timbre combining fundamental + soft harmonics
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const osc3 = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();

  osc1.type = 'triangle';
  osc1.frequency.setValueAtTime(frequency, now);

  osc2.type = 'sine';
  osc2.frequency.setValueAtTime(frequency * 2, now);

  osc3.type = 'sine';
  osc3.frequency.setValueAtTime(frequency * 3, now);

  const g2 = ctx.createGain();
  g2.gain.setValueAtTime(0.24, now);
  const g3 = ctx.createGain();
  g3.gain.setValueAtTime(0.08, now);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(2800, now);
  filter.frequency.exponentialRampToValueAtTime(900, now + durationSeconds);

  osc1.connect(filter);
  osc2.connect(g2);
  g2.connect(filter);
  osc3.connect(g3);
  g3.connect(filter);

  filter.connect(masterGain);
  masterGain.connect(ctx.destination);

  osc1.start(now);
  osc2.start(now);
  osc3.start(now);

  osc1.stop(now + durationSeconds + 0.05);
  osc2.stop(now + durationSeconds + 0.05);
  osc3.stop(now + durationSeconds + 0.05);
}

export function playChord(frequencies: number[], arpeggiate = true): void {
  frequencies.forEach((freq, idx) => {
    const delayMs = arpeggiate ? idx * 75 : 0;
    window.setTimeout(() => {
      playPianoNote(freq, 1.4, 0.2);
    }, delayMs);
  });
}

export function playIntervalSequence(frequencies: number[]): void {
  frequencies.forEach((freq, idx) => {
    window.setTimeout(() => {
      playPianoNote(freq, 0.85, 0.26);
    }, idx * 520);
  });
}

export function playMetronomeClick(accent = false): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(accent ? 1100 : 760, now);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(accent ? 0.25 : 0.14, now + 0.005);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.07);
}

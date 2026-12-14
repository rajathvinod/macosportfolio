'use client';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  frequency: number,
  duration: number,
  type: OscillatorType = 'sine',
  gainValue = 0.04,
  delay = 0,
  endFrequency?: number
) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, now);
  if (endFrequency !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(endFrequency, now + duration);
  }

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainValue, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

/** Warm major chord startup chime inspired by macOS. */
export function playBootChime(enabled: boolean) {
  if (!enabled) return;
  const chord = [196.0, 246.94, 293.66, 392.0, 493.88];
  chord.forEach((freq) => {
    playTone(freq, 1.8, 'triangle', 0.03, 0.05);
  });
}

/** Subtle UI tap for menus, Spotlight, and buttons. */
export function playUiTap(enabled: boolean) {
  if (!enabled) return;
  playTone(540, 0.06, 'sine', 0.02, 0, 420);
}

/** Soft swoosh when opening or minimizing windows. */
export function playWindowSwoosh(enabled: boolean, opening = true) {
  if (!enabled) return;
  playTone(opening ? 280 : 440, 0.14, 'sine', 0.025, 0, opening ? 480 : 240);
}

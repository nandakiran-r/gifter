// Tiny Web Audio "Christmas chimes" engine — no audio files needed.

let ctx = null;

function getCtx() {
  if (typeof window === 'undefined') return null;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  try {
    if (!ctx) ctx = new AC();
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  } catch {
    return null;
  }
}

function tone(c, freq, at, dur, gain, type = 'sine') {
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, at);
  g.gain.setValueAtTime(0.0001, at);
  g.gain.exponentialRampToValueAtTime(gain, at + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  osc.connect(g);
  g.connect(c.destination);
  osc.start(at);
  osc.stop(at + dur + 0.06);
}

// Soft blip for buttons / toggles
export function playClick(enabled) {
  if (!enabled) return;
  const c = getCtx();
  if (!c) return;
  const t = c.currentTime + 0.01;
  tone(c, 880, t, 0.18, 0.035, 'sine');
  tone(c, 1318.5, t + 0.06, 0.22, 0.02, 'sine');
}

// Rising shimmer while the gift opens
export function playUnwrap(enabled) {
  if (!enabled) return;
  const c = getCtx();
  if (!c) return;
  const t = c.currentTime + 0.02;
  [392, 493.88, 587.33, 698.46, 783.99, 987.77].forEach((f, i) => {
    tone(c, f, t + i * 0.075, 0.42, 0.045, 'triangle');
    tone(c, f * 2, t + i * 0.075, 0.3, 0.018, 'sine');
  });
}

// Warm chord + sparkles when the note appears
export function playReveal(enabled) {
  if (!enabled) return;
  const c = getCtx();
  if (!c) return;
  const t = c.currentTime + 0.03;
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
    tone(c, f, t + i * 0.09, 1.7, 0.05, 'sine');
  });
  [130.81, 261.63].forEach((f, i) => {
    tone(c, f, t + i * 0.06, 1.9, 0.045, 'triangle');
  });
  [1568, 1975.5, 2349.3, 2637].forEach((f, i) => {
    tone(c, f, t + 0.5 + i * 0.07, 0.6, 0.018, 'sine');
  });
}

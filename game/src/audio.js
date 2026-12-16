// Tiny synthesized sound effects (WebAudio, no audio files). The context is
// created lazily on the first user gesture, as browsers require.

let ctx = null;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.12) {
  const ac = ensure();
  if (!ac) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const start = ac.currentTime + at;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  amp.gain.setValueAtTime(0, start);
  amp.gain.linearRampToValueAtTime(gain, start + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(start);
  osc.stop(start + dur + 0.05);
}

export function playSound(name, muted) {
  if (muted) return;
  if (name === 'found') {
    tone(880, 0, 0.16, 'sine', 0.13);
    tone(1318, 0.09, 0.22, 'sine', 0.11);
  } else if (name === 'wrong') {
    tone(196, 0, 0.2, 'triangle', 0.1);
    tone(165, 0.1, 0.24, 'triangle', 0.09);
  } else if (name === 'hint') {
    tone(1175, 0, 0.3, 'sine', 0.07);
    tone(1568, 0.14, 0.34, 'sine', 0.06);
  } else if (name === 'win') {
    [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.13, 0.34, 'triangle', 0.12));
  } else if (name === 'click') {
    tone(660, 0, 0.07, 'sine', 0.06);
  }
}

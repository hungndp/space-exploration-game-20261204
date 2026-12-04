// Synthesized sound: tiny WebAudio bleeps, no audio files, no network.
// Every effect is an oscillator envelope; music is a slow two-note drift pad.
export function createAudio() {
  let ctx = null;
  let enabled = true;
  let padTimer = null;

  function ensure() {
    if (!ctx) {
      try {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
      } catch {
        ctx = null;
      }
    }
    if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }

  function tone(freq, dur, type, vol, when = 0) {
    const ac = ensure();
    if (!ac || !enabled) return;
    const t0 = ac.currentTime + when;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain).connect(ac.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  return {
    unlock() {
      ensure();
    },
    toggle() {
      enabled = !enabled;
      return enabled;
    },
    get enabled() {
      return enabled;
    },
    click() {
      tone(660, 0.08, 'square', 0.05);
    },
    fly() {
      tone(220, 0.5, 'sine', 0.08);
      tone(330, 0.5, 'sine', 0.05, 0.12);
    },
    slingshot() {
      tone(440, 0.18, 'triangle', 0.09);
      tone(660, 0.22, 'triangle', 0.09, 0.1);
      tone(880, 0.3, 'triangle', 0.07, 0.2);
    },
    scan() {
      tone(880, 0.12, 'sine', 0.06);
      tone(1174, 0.16, 'sine', 0.06, 0.1);
    },
    discover() {
      tone(523, 0.2, 'triangle', 0.09);
      tone(659, 0.2, 'triangle', 0.09, 0.12);
      tone(784, 0.35, 'triangle', 0.09, 0.24);
    },
    coin() {
      tone(988, 0.1, 'square', 0.04);
      tone(1319, 0.18, 'square', 0.04, 0.08);
    },
    feat() {
      [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.25, 'triangle', 0.08, i * 0.1));
    },
    bad() {
      tone(196, 0.3, 'sawtooth', 0.05);
      tone(147, 0.4, 'sawtooth', 0.05, 0.15);
    },
    // A slow ambient pad: two detuned sines, re-triggered every few seconds.
    startPad() {
      if (padTimer) return;
      const play = () => {
        tone(110, 3.5, 'sine', 0.02);
        tone(165, 3.5, 'sine', 0.015, 0.4);
      };
      play();
      padTimer = window.setInterval(play, 4000);
    },
  };
}

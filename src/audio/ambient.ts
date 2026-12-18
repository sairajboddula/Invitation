/**
 * Sound for the invitation. Nothing plays until the guest interacts (browser
 * autoplay rules and good manners). If `wedding.music.src` is set, that file
 * is looped; otherwise a gentle South Indian "mangala vaadyam" is synthesised
 * live — the auspicious music of every Telugu wedding:
 *   • a shruti drone (Sa–Pa–Sa),
 *   • a nadaswaram-like reed voice playing phrases in Raga Mohanam with
 *     gliding gamakas and vibrato,
 *   • a soft thavil pulse in Adi talam (8 beats).
 */

type Engine = {
  start: () => Promise<void>;
  stop: () => void;
  chime: () => void;
  readonly playing: boolean;
};

const SA = 146.83; // D3 — a typical nadaswaram/shruti pitch.
const BEAT = 0.6; // seconds per beat (~100 bpm, unhurried and festive)

// Raga Mohanam (S R2 G3 P D2). Index → ratio; negatives are the lower octave.
const MOHANAM: Record<number, number> = {
  [-2]: 3 / 4, // Pa (lower)
  [-1]: 5 / 6, // Dha (lower)
  0: 1, // Sa
  1: 9 / 8, // Ri
  2: 5 / 4, // Ga
  3: 3 / 2, // Pa
  4: 5 / 3, // Dha
  5: 2, // Sa'
  6: 9 / 4, // Ri'
  7: 5 / 2, // Ga'
};

type Note = [degree: number | null, beats: number];

/** Hand-composed phrases in Mohanam; the melody wanders between them. */
const PHRASES: Note[][] = [
  [[0, 1], [1, 0.5], [2, 0.5], [3, 1], [2, 0.5], [1, 0.5], [0, 2], [null, 1]],
  [[2, 0.5], [3, 0.5], [4, 1], [5, 1.5], [4, 0.5], [3, 1], [2, 2], [null, 1]],
  [[3, 0.5], [4, 0.5], [5, 0.5], [6, 0.5], [7, 1.5], [6, 0.5], [5, 1], [4, 0.5], [3, 0.5], [3, 2], [null, 1]],
  [[2, 0.5], [2, 0.5], [3, 0.5], [2, 0.5], [1, 0.5], [0, 0.5], [1, 1], [2, 1.5], [1, 0.5], [0, 0.5], [-1, 0.5], [0, 2.5], [null, 1]],
  [[5, 1], [4, 0.5], [3, 0.5], [4, 1], [3, 0.5], [2, 0.5], [3, 1], [2, 0.5], [1, 0.5], [0, 2], [null, 1]],
  [[-2, 0.5], [-1, 0.5], [0, 1], [1, 0.5], [2, 0.5], [3, 0.5], [4, 0.5], [5, 2], [null, 1]],
];

export function createAudioEngine(fileSrc?: string): Engine {
  let ctx: AudioContext | null = null;
  let master: GainNode | null = null;
  let space: GainNode | null = null;
  let timer = 0;
  let drone: OscillatorNode[] = [];
  let audioEl: HTMLAudioElement | null = null;
  let playing = false;

  const ensureCtx = () => {
    if (ctx) return ctx;
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0;
    // A feedback delay acts as the echo of an open-air pandal.
    const delay = ctx.createDelay(1.5);
    delay.delayTime.value = 0.33;
    const fb = ctx.createGain();
    fb.gain.value = 0.32;
    const tone = ctx.createBiquadFilter();
    tone.type = 'lowpass';
    tone.frequency.value = 2400;
    space = ctx.createGain();
    space.gain.value = 0.35;
    space.connect(delay);
    delay.connect(tone);
    tone.connect(fb);
    fb.connect(delay);
    tone.connect(master);
    master.connect(ctx.destination);
    return ctx;
  };

  /** Continuous shruti drone: Sa, Pa and upper Sa through a warm filter. */
  const startDrone = () => {
    if (!ctx || !master) return;
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 750;
    const g = ctx.createGain();
    g.gain.value = 0.022;
    // Slow "breathing" swell, like a shruti box.
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 0.18;
    lfoGain.gain.value = 0.007;
    lfo.connect(lfoGain).connect(g.gain);
    lfo.start();
    drone = [lfo];
    [SA / 2, (SA / 2) * 1.5, SA].forEach((fq, i) => {
      const o = ctx!.createOscillator();
      o.type = 'sawtooth';
      o.frequency.value = fq;
      o.detune.value = i * 2 - 2;
      o.connect(f);
      o.start();
      drone.push(o);
    });
    f.connect(g).connect(master);
  };

  /** One nadaswaram note: a bright reed tone that glides in from the previous pitch. */
  const reed = (from: number, to: number, when: number, dur: number) => {
    if (!ctx || !master || !space) return;
    const end = when + dur;
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, when);
    env.gain.exponentialRampToValueAtTime(0.05, when + 0.05);
    env.gain.setValueAtTime(0.05, Math.max(when + 0.06, end - 0.08));
    env.gain.exponentialRampToValueAtTime(0.0001, end + 0.06);

    // Nasal double-reed formants.
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 260;
    const f1 = ctx.createBiquadFilter();
    f1.type = 'peaking';
    f1.frequency.value = 1150;
    f1.Q.value = 1.4;
    f1.gain.value = 9;
    const f2 = ctx.createBiquadFilter();
    f2.type = 'peaking';
    f2.frequency.value = 2700;
    f2.Q.value = 2;
    f2.gain.value = 5;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 3600;

    // Vibrato that blooms on longer notes.
    const vib = ctx.createOscillator();
    const vibDepth = ctx.createGain();
    vib.frequency.value = 5.4;
    vibDepth.gain.setValueAtTime(0, when);
    vibDepth.gain.linearRampToValueAtTime(to * (dur > 0.5 ? 0.009 : 0.003), when + Math.min(0.4, dur));
    vib.connect(vibDepth);

    const glide = Math.min(0.09, dur * 0.3);
    [
      ['sawtooth', 1, 1],
      ['square', 1.002, 0.25],
    ].forEach(([type, mult, vol]) => {
      const o = ctx!.createOscillator();
      o.type = type as OscillatorType;
      o.frequency.setValueAtTime(from * (mult as number), when);
      o.frequency.exponentialRampToValueAtTime(to * (mult as number), when + glide);
      vibDepth.connect(o.frequency);
      const og = ctx!.createGain();
      og.gain.value = vol as number;
      o.connect(og).connect(hp);
      o.start(when);
      o.stop(end + 0.1);
    });
    vib.start(when);
    vib.stop(end + 0.1);
    hp.connect(f1).connect(f2).connect(lp).connect(env);
    env.connect(master);
    env.connect(space);
  };

  /** Thavil: a deep "thom" (low hand) or a crisp "tha" (stick). */
  const thavil = (when: number, kind: 'thom' | 'tha', vol = 1) => {
    if (!ctx || !master) return;
    if (kind === 'thom') {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(120, when);
      o.frequency.exponentialRampToValueAtTime(52, when + 0.22);
      g.gain.setValueAtTime(0.0001, when);
      g.gain.exponentialRampToValueAtTime(0.16 * vol, when + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, when + 0.4);
      o.connect(g).connect(master);
      o.start(when);
      o.stop(when + 0.45);
    } else {
      const len = Math.floor(ctx.sampleRate * 0.08);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 2200;
      bp.Q.value = 1.2;
      const g = ctx.createGain();
      g.gain.value = 0.09 * vol;
      src.connect(bp).connect(g).connect(master);
      src.start(when);
    }
  };

  // Adi talam (8 beats) — half-beat grid with a gentle festive groove.
  const GROOVE: [number, 'thom' | 'tha', number][] = [
    [0, 'thom', 1],
    [1, 'tha', 0.6],
    [1.5, 'tha', 0.4],
    [2, 'thom', 0.7],
    [3, 'tha', 0.7],
    [4, 'thom', 1],
    [5, 'tha', 0.6],
    [5.5, 'tha', 0.4],
    [6, 'thom', 0.6],
    [6.5, 'thom', 0.5],
    [7, 'tha', 0.8],
    [7.5, 'tha', 0.5],
  ];

  const schedule = () => {
    if (!ctx) return;
    const startAt = ctx.currentTime + 0.15;
    let melodyTime = startAt + BEAT * 8; // the drone and drum settle in first
    let barTime = startAt;
    let prev = SA * 2;
    let phrase = 0;
    let bars = 0;
    const loop = () => {
      if (!ctx || !playing) return;
      const horizon = ctx.currentTime + 2;
      while (barTime < horizon) {
        // The thavil joins softly after the first cycle.
        const vol = bars === 0 ? 0.4 : 1;
        GROOVE.forEach(([b, k, v]) => thavil(barTime + b * BEAT, k, v * vol));
        barTime += BEAT * 8;
        bars++;
      }
      while (melodyTime < horizon) {
        for (const [deg, beats] of PHRASES[phrase]) {
          const dur = beats * BEAT;
          if (deg !== null) {
            const fq = SA * 2 * MOHANAM[deg];
            reed(prev, fq, melodyTime, dur * 0.97);
            prev = fq;
          }
          melodyTime += dur;
        }
        // Wander to a neighbouring phrase, occasionally leaping, so it never loops mechanically.
        const step = Math.random() < 0.7 ? 1 : Math.floor(Math.random() * PHRASES.length);
        phrase = (phrase + step) % PHRASES.length;
      }
      timer = window.setTimeout(loop, 400);
    };
    loop();
  };

  return {
    get playing() {
      return playing;
    },
    async start() {
      if (playing) return;
      playing = true;
      if (fileSrc) {
        if (!audioEl) {
          audioEl = new Audio(fileSrc);
          audioEl.loop = true;
          audioEl.volume = 0;
        }
        try {
          await audioEl.play();
        } catch {
          playing = false;
          return;
        }
        const el = audioEl;
        const fade = window.setInterval(() => {
          el.volume = Math.min(0.55, el.volume + 0.03);
          if (el.volume >= 0.55) window.clearInterval(fade);
        }, 80);
        return;
      }
      const c = ensureCtx();
      if (c.state === 'suspended') await c.resume();
      master!.gain.cancelScheduledValues(c.currentTime);
      master!.gain.setTargetAtTime(0.85, c.currentTime, 0.8);
      startDrone();
      schedule();
    },
    stop() {
      playing = false;
      window.clearTimeout(timer);
      if (audioEl) {
        const el = audioEl;
        const fade = window.setInterval(() => {
          el.volume = Math.max(0, el.volume - 0.05);
          if (el.volume <= 0) {
            window.clearInterval(fade);
            el.pause();
          }
        }, 60);
      }
      if (ctx && master) {
        master.gain.setTargetAtTime(0, ctx.currentTime, 0.3);
        const old = drone;
        drone = [];
        const at = ctx.currentTime + 1.5;
        old.forEach((o) => o.stop(at));
      }
    },
    chime() {
      // Temple-bell shimmer for the opening of the doors.
      const c = ensureCtx();
      if (c.state === 'suspended') void c.resume();
      const now = c.currentTime + 0.02;
      const g = c.createGain();
      g.gain.value = 1;
      g.connect(c.destination);
      const bell = (f: number, t: number, v: number) => {
        [1, 2.76, 5.4, 8.93].forEach((p, i) => {
          const o = c.createOscillator();
          const og = c.createGain();
          o.type = 'sine';
          o.frequency.value = f * p;
          og.gain.setValueAtTime(0.0001, t);
          og.gain.exponentialRampToValueAtTime((v * [1, 0.5, 0.25, 0.12][i]) / (i + 1), t + 0.005);
          og.gain.exponentialRampToValueAtTime(0.0001, t + 3.2 / (i * 0.6 + 1));
          o.connect(og).connect(g);
          o.start(t);
          o.stop(t + 3.4);
        });
      };
      bell(SA * 4, now, 0.12);
      bell(SA * 6, now + 0.18, 0.08);
      bell(SA * 8, now + 0.36, 0.05);
    },
  };
}

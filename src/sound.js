// Generated soundscape (no audio files). Each film has its own mix of wind, water,
// lake, birds; the route adds an engine that follows the car's speed.
const FILM_MIX = [
  { wind: 0.7 }, // snowy valley
  { water: 0.8, birds: 0.3 }, // Lidder river
  { wind: 0.4 }, // road trip
  { lake: 0.9, birds: 0.2 }, // Dal Lake shikara
  { wind: 0.6 }, // group in the snow
  { wind: 0.8 }, // gondola
  { birds: 0.6, wind: 0.3 }, // pony trail
  { water: 0.9, birds: 0.4 }, // pine stream
  { water: 1 }, // Aharbal falls
  { wind: 0.8 }, // gondola over snow
  { wind: 0.5, water: 0.4 }, // frozen falls
  { wind: 0.4, birds: 0.2 }, // mountain road
  { wind: 0.6 }, // snowy switchbacks
  { birds: 0.7, wind: 0.25 }, // saffron field
  { water: 0.7, wind: 0.2 }, // river from above
  { water: 0.5, wind: 0.4 }, // ice waterfall
  { water: 0.9, birds: 0.3 }, // snowmelt rapids
  { water: 1, birds: 0.2 }, // waterfall in the green
  { lake: 0.8, birds: 0.3 }, // Dal Lake boulevard
  { water: 0.7, wind: 0.3 }, // Drung waterfall
  { wind: 0.7 }, // ski slopes
  { wind: 0.5 }, // winter drive
  { wind: 0.5, birds: 0.3 }, // winter to summer
  { wind: 0.8 }, // fresh powder
];

function noiseBuffer(ctx, type) {
  const len = ctx.sampleRate * 4;
  const buf = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = buf.getChannelData(c);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      if (type === 'brown') { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; } else d[i] = w * 0.5;
    }
  }
  return buf;
}

export function buildSound({ button, getFilm, getNight }) {
  let ctx;
  let master;
  const layers = {};
  let engine;
  let carSpeed = 0;
  let on = false;
  let timer;

  const src = (buf) => {
    const s = ctx.createBufferSource();
    s.buffer = buf;
    s.loop = true;
    s.start(0, Math.random() * 3);
    return s;
  };
  const gainNode = (v = 0) => { const g = ctx.createGain(); g.gain.value = v; return g; };

  const init = () => {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = gainNode(0);
    const comp = ctx.createDynamicsCompressor();
    master.connect(comp).connect(ctx.destination);
    const brown = noiseBuffer(ctx, 'brown');
    const white = noiseBuffer(ctx, 'white');

    // wind: brown noise through a slowly wandering band
    {
      const f = ctx.createBiquadFilter();
      f.type = 'bandpass'; f.frequency.value = 420; f.Q.value = 0.7;
      const lfo = ctx.createOscillator(); const lg = gainNode(260);
      lfo.frequency.value = 0.07; lfo.connect(lg).connect(f.frequency); lfo.start();
      const g = gainNode();
      src(brown).connect(f).connect(g).connect(master);
      layers.wind = { g, scale: 0.9 };
    }
    // water: bright noise, its loudness bubbling with a low-passed noise "babble"
    {
      const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1100; f.Q.value = 0.5;
      const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 300;
      const g = gainNode(); const mod = gainNode(0.5);
      const babble = ctx.createBiquadFilter(); babble.type = 'lowpass'; babble.frequency.value = 9;
      const depth = gainNode(1.6);
      src(white).connect(babble).connect(depth).connect(mod.gain);
      src(white).connect(hp).connect(f).connect(mod).connect(g).connect(master);
      layers.water = { g, scale: 0.55 };
    }
    // lake: soft low swells against a hull
    {
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 380;
      const swell = gainNode(0.5);
      const lfo = ctx.createOscillator(); const lg = gainNode(0.45);
      lfo.frequency.value = 0.16; lfo.connect(lg).connect(swell.gain); lfo.start();
      const g = gainNode();
      src(brown).connect(f).connect(swell).connect(g).connect(master);
      layers.lake = { g, scale: 1.1, plip: true };
    }
    // birds: short synthesized chirps, scheduled at random
    layers.birds = { g: gainNode(), scale: 0.22 };
    layers.birds.g.connect(master);
    // engine: two detuned saws under a low-pass, driven by the car
    {
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 240;
      const g = gainNode();
      const oscs = [52, 78.5].map((hz) => { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = hz; o.connect(f); o.start(); return o; });
      f.connect(g).connect(master);
      engine = { g, f, oscs };
    }
  };

  const chirp = (t) => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    const base = 2400 + Math.random() * 1600;
    o.frequency.setValueAtTime(base, t);
    o.frequency.exponentialRampToValueAtTime(base * (1.3 + Math.random() * 0.5), t + 0.06);
    o.frequency.exponentialRampToValueAtTime(base * 0.9, t + 0.12);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(1, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.13);
    o.connect(g).connect(layers.birds.g);
    o.start(t);
    o.stop(t + 0.15);
  };
  const plip = (t) => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.frequency.setValueAtTime(700 + Math.random() * 300, t);
    o.frequency.exponentialRampToValueAtTime(320, t + 0.18);
    g.gain.setValueAtTime(0.05, t);
    g.gain.exponentialRampToValueAtTime(0.0005, t + 0.25);
    o.connect(g).connect(layers.lake.g);
    o.start(t);
    o.stop(t + 0.3);
  };

  let nextBird = 0;
  let nextPlip = 0;
  const mixTick = () => {
    const now = ctx.currentTime;
    const mix = FILM_MIX[getFilm()] || {};
    const night = getNight();
    Object.entries(layers).forEach(([k, l]) => {
      let v = (mix[k] || 0) * l.scale;
      if (k === 'birds') v *= 1 - night * 0.9;
      l.g.gain.setTargetAtTime(v, now, 0.9);
    });
    engine.g.gain.setTargetAtTime(carSpeed * 0.16, now, 0.25);
    engine.oscs.forEach((o, i) => o.frequency.setTargetAtTime((i ? 78.5 : 52) * (1 + carSpeed * 0.9), now, 0.25));
    engine.f.frequency.setTargetAtTime(240 + carSpeed * 600, now, 0.25);
    if ((mix.birds || 0) > 0 && now > nextBird) {
      const n = 2 + Math.floor(Math.random() * 3);
      for (let i = 0; i < n; i++) chirp(now + 0.05 + i * (0.13 + Math.random() * 0.08));
      nextBird = now + 1.5 + Math.random() * 4;
    }
    if ((mix.lake || 0) > 0 && now > nextPlip) {
      plip(now + 0.05);
      nextPlip = now + 2 + Math.random() * 5;
    }
  };

  const setOn = (v) => {
    on = v;
    button.classList.toggle('is-on', on);
    button.setAttribute('aria-pressed', String(on));
    if (!ctx) init();
    ctx.resume();
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setTargetAtTime(on ? 0.6 : 0, ctx.currentTime, 0.6);
    clearInterval(timer);
    if (on) { mixTick(); timer = setInterval(mixTick, 250); }
  };
  button.setAttribute('aria-pressed', 'false');
  button.addEventListener('click', () => setOn(!on));
  document.addEventListener('visibilitychange', () => {
    if (!ctx) return;
    if (document.hidden) ctx.suspend(); else if (on) ctx.resume();
  });

  return {
    setCarSpeed: (s) => { carSpeed = s; },
    levels: () => (ctx ? Object.fromEntries([...Object.entries(layers).map(([k, l]) => [k, +l.g.gain.value.toFixed(2)]), ['engine', +engine.g.gain.value.toFixed(3)]]) : null),
  };
}

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const NS = 'http://www.w3.org/2000/svg';
const sstep = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// Equirectangular projection of the Kashmir valley into the 1000×520 map
// (lon 74.15–75.60 E, lat 33.70–34.45 N). Roads are simplified, places are real.
const W = 1000;
const H = 520;
const geo = (lon, lat) => [((lon - 74.15) / 1.45) * W, ((34.45 - lat) / 0.75) * H];

const PLACE = {
  sxr: geo(74.774, 33.987),
  sri: geo(74.8, 34.08),
  dal: geo(74.86, 34.12),
  pattan: geo(74.56, 34.16),
  tangmarg: geo(74.42, 34.06),
  gul: geo(74.38, 34.05),
  ganderbal: geo(74.78, 34.23),
  kangan: geo(74.9, 34.26),
  gund: geo(75.1, 34.27),
  son: geo(75.29, 34.3),
  pampore: geo(74.93, 34.02),
  awanti: geo(75.05, 33.92),
  bijbehara: geo(75.11, 33.79),
  aishmuqam: geo(75.23, 33.88),
  pah: geo(75.32, 34.01),
  aru: geo(75.27, 34.09),
  wular: geo(74.58, 34.36),
  sopore: geo(74.47, 34.29),
  baramulla: geo(74.34, 34.2),
  sumbal: geo(74.64, 34.23),
};
const P = PLACE;
const mid = (a, b, dx = 0, dy = 0) => [(a[0] + b[0]) / 2 + dx, (a[1] + b[1]) / 2 + dy];

const ROADS = {
  sxr: [P.sri, mid(P.sri, P.sxr, -8), P.sxr],
  gul: [P.sri, mid(P.sri, P.tangmarg, 0, 6), P.tangmarg, [P.gul[0] + 14, P.gul[1] + 12], P.gul],
  son: [P.sri, P.ganderbal, P.kangan, mid(P.kangan, P.gund, 0, 4), P.gund, mid(P.gund, P.son, 0, 2), P.son],
  pah: [P.sri, P.pampore, P.awanti, P.bijbehara, P.aishmuqam, mid(P.aishmuqam, P.pah, -10), P.pah],
  aru: [P.pah, mid(P.pah, P.aru, 10), P.aru],
  nh1: [P.sri, mid(P.sri, P.pattan, 0, -6), P.pattan, P.baramulla, [0, P.baramulla[1] - 12]],
};
const rev = (a) => [...a].reverse();

// The published Kashmir Classic itinerary (travelqueholidays.com), one leg per day.
// sleep = the town whose lights come on at dusk that night.
const DAYS = [
  { title: 'Arrival in Srinagar', desc: 'Airport transfer, settle into your hotel or houseboat, then a first slow look at Dal Lake.', night: 'Night 1 · Srinagar', legs: [rev(ROADS.sxr)], pin: 'sri', sleep: 'sri' },
  { title: 'Gulmarg day excursion', desc: 'A full day for Gulmarg’s meadows and mountain setting. The gondola is optional. Back to Srinagar.', night: 'Night 2 · Srinagar', legs: [ROADS.gul, rev(ROADS.gul)], pin: 'gul', sleep: 'sri' },
  { title: 'Sonamarg & the Sindh valley', desc: 'Mountain scenery along the Sindh river, towards Thajiwas when access allows. Back to Srinagar.', night: 'Night 3 · Srinagar', legs: [ROADS.son, rev(ROADS.son)], pin: 'son', sleep: 'sri' },
  { title: 'Srinagar to Pahalgam', desc: 'South past the saffron fields, then up the Lidder valley. Unhurried time by the river.', night: 'Night 4 · Pahalgam', legs: [ROADS.pah], pin: 'pah', sleep: 'pah' },
  { title: 'Pahalgam valleys', desc: 'Betaab, Aru or Chandanwari as the roads allow, then back to Srinagar for the final night.', night: 'Night 5 · Srinagar', legs: [ROADS.aru, rev(ROADS.aru), rev(ROADS.pah)], pin: 'aru', sleep: 'sri' },
  { title: 'Departure', desc: 'A calm last morning, timed around your flight home.', night: 'Five nights in Kashmir', legs: [ROADS.sxr], pin: 'sxr', sleep: null },
];

const PINS = [
  { id: 'sri', name: 'Srinagar', sub: 'Dal Lake · 4 nights', day: 0, side: 'right', hub: true },
  { id: 'gul', name: 'Gulmarg', sub: 'Day 2', day: 1, side: 'down' },
  { id: 'son', name: 'Sonamarg', sub: 'Day 3', day: 2, side: 'up' },
  { id: 'pah', name: 'Pahalgam', sub: 'Day 4 · 1 night', day: 3, side: 'down' },
  { id: 'aru', name: 'Aru valley', sub: 'Day 5', day: 4, side: 'right', small: true },
  { id: 'sxr', name: 'Airport', sub: 'SXR', day: 5, side: 'down', small: true },
  { id: 'pattan', name: 'Our base', sub: 'Pattan', base: true, side: 'up' },
];

// Catmull-Rom through the points → smooth cubic path
function smooth(pts) {
  const p = pts.filter((q, i) => i === 0 || q[0] !== pts[i - 1][0] || q[1] !== pts[i - 1][1]);
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] || p[i];
    const b = p[i];
    const c = p[i + 1];
    const e = p[i + 2] || c;
    const t = 0.18;
    const c1 = [b[0] + (c[0] - a[0]) * t, b[1] + (c[1] - a[1]) * t];
    const c2 = [c[0] - (e[0] - b[0]) * t, c[1] - (e[1] - b[1]) * t];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)}, ${c2[0].toFixed(1)} ${c2[1].toFixed(1)}, ${c[0].toFixed(1)} ${c[1].toFixed(1)}`;
  }
  return d;
}
const el = (tag, attrs, parent) => {
  const n = document.createElementNS(NS, tag);
  Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v));
  parent?.appendChild(n);
  return n;
};

export function buildJourney({ stage, lenis, reduced = false, onSpeed } = {}) {
  const svg = $('#journeyMap svg');
  const terrain = $('#mapTerrain');
  const roadsG = $('#mapRoads');
  const route = $('#roadPath');
  const trail = $('#journeyTrail');
  const trailMask = $('#trailMask');
  const flow = $('#journeyFlow');
  const night = $('#mapNight');
  const sun = $('#mapSun');
  const halo = $('#carHalo');
  const car = $('#car');
  const body = $('#carBody');
  const beam = $('.car__beam', car);
  const pinsG = $('#journeyPins');
  const dustG = $('#journeyDust');
  const plansG = $('#journeyPlans');
  const townsG = $('#mapTowns');
  const labelsEl = $('#journeyLabels');
  const mapEl = $('#journeyMap');
  const cloudEls = $$('#journeyClouds i');
  const mobile = () => window.innerWidth < 820;

  // ---- terrain: rivers, lakes, ranges -------------------------------------------------
  const jhelum = [P.bijbehara, P.awanti, P.pampore, P.sri, P.sumbal, [P.wular[0] + 6, P.wular[1] + 16]];
  const jhelumOut = [[P.wular[0] - 26, P.wular[1] + 14], P.sopore, P.baramulla, [0, P.baramulla[1] + 30]];
  const sindh = [P.son, P.gund, P.kangan, P.ganderbal, P.sumbal];
  const lidder = [P.aru, P.pah, P.aishmuqam, P.bijbehara];
  [jhelum, jhelumOut, sindh, lidder].forEach((r, i) => el('path', { d: smooth(r), class: `map__river${i === 0 || i === 1 ? ' map__river--main' : ''}` }, terrain));
  el('ellipse', { cx: P.dal[0], cy: P.dal[1], rx: 13, ry: 19, class: 'map__lake', transform: `rotate(-20 ${P.dal[0]} ${P.dal[1]})` }, terrain);
  el('ellipse', { cx: P.wular[0], cy: P.wular[1], rx: 38, ry: 19, class: 'map__lake', transform: `rotate(-8 ${P.wular[0]} ${P.wular[1]})` }, terrain);
  [
    ['Wular Lake', P.wular[0], P.wular[1] - 28, 0, 'map__water'],
    ['Jhelum', P.awanti[0] + 22, P.awanti[1] + 4, 44, 'map__water'],
    ['Sindh', P.gund[0] - 40, P.gund[1] - 14, -3, 'map__water'],
    ['Lidder', P.aishmuqam[0] + 26, P.aishmuqam[1] + 10, -52, 'map__water'],
    ['P I R   P A N J A L', 210, 430, -24, 'map__range'],
    ['G R E A T   H I M A L A Y A', 600, 36, -4, 'map__range'],
    ['Kashmir Valley', 560, 230, -8, 'map__valley'],
  ].forEach(([t, x, y, r, c]) => {
    const n = el('text', { x, y, class: c, transform: `rotate(${r} ${x} ${y})`, 'text-anchor': 'middle' }, terrain);
    n.textContent = t;
  });

  // ---- roads + the car's full six-day route -------------------------------------------
  el('path', { d: smooth(ROADS.nh1), class: 'map__hwy' }, roadsG);
  ['gul', 'son', 'pah', 'aru', 'sxr'].forEach((k) => {
    el('path', { d: smooth(ROADS[k]), class: 'journey__road' }, roadsG);
    el('path', { d: smooth(ROADS[k]), class: 'journey__lane' }, roadsG);
  });
  const full = DAYS.flatMap((d) => d.legs.flat());
  const dPath = smooth(full);
  [route, trail, trailMask, flow].forEach((n) => n.setAttribute('d', dPath));
  const total = route.getTotalLength();

  // locate each day's start/turnaround/end on the continuous route
  const N = 1600;
  const samples = Array.from({ length: N + 1 }, (_, i) => {
    const l = (i / N) * total;
    const p = route.getPointAtLength(l);
    return { l, x: p.x, y: p.y };
  });
  let cursor = 0;
  const find = (pt) => {
    let best = null;
    for (let i = cursor; i <= N; i++) {
      const s = samples[i];
      const d = (s.x - pt[0]) ** 2 + (s.y - pt[1]) ** 2;
      if (d < 16) { best = i; while (best < N && (samples[best + 1].x - pt[0]) ** 2 + (samples[best + 1].y - pt[1]) ** 2 < d) best++; break; }
    }
    cursor = Math.min(N, (best ?? cursor) + 12);
    return samples[best ?? N].l;
  };
  let prevEnd = 0;
  DAYS.forEach((d, i) => {
    d.start = i === 0 ? 0 : prevEnd;
    const ends = d.legs.map((leg) => leg[leg.length - 1]);
    // first leg end = the turnaround on out-and-back days
    d.turn = d.legs.length > 1 ? find(ends[0]) : null;
    if (d.legs.length > 2) find(ends[1]);
    d.end = i === DAYS.length - 1 ? total : find(ends[ends.length - 1]);
    prevEnd = d.end;
  });

  // today's leg drawn ahead of the car as a dotted promise; tonight's town lights
  DAYS.forEach((d) => { d.plan = el('path', { d: smooth(d.legs.flat()), class: 'journey__plan' }, plansG); });
  const towns = Object.fromEntries(['sri', 'pah'].map((k) => [k, el('circle', { cx: P[k][0], cy: P[k][1], r: 56, fill: 'url(#townGlow)', class: 'map__town' }, townsG)]));

  // ---- pins + labels ----------------------------------------------------------------
  PINS.forEach((pin) => {
    const [x, y] = PLACE[pin.id];
    const g = el('g', { class: `pin${pin.hub ? ' pin--hub' : ''}${pin.small ? ' pin--small' : ''}${pin.base ? ' pin--base' : ''}`, transform: `translate(${x.toFixed(1)} ${y.toFixed(1)})` }, pinsG);
    g.innerHTML = pin.base
      ? '<g class="pin__core"><rect class="pin__ring" x="-7" y="-7" width="14" height="14" rx="2" transform="rotate(45)"/><circle class="pin__dot" r="2.6"/></g>'
      : '<circle class="pin__pulse" r="10"/><g class="pin__core"><circle class="pin__ring" r="11"/><circle class="pin__dot" r="4.5"/></g>';
    pin.g = g;
    pin.x = x;
    pin.y = y;
    const lbl = document.createElement(pin.day != null ? 'button' : 'div');
    lbl.className = `jlabel jlabel--${pin.side}${pin.small ? ' jlabel--small' : ''}${pin.base ? ' jlabel--base' : ''}`;
    if (pin.day != null) { lbl.type = 'button'; lbl.setAttribute('aria-label', `Go to day ${pin.day + 1}: ${pin.name}`); }
    lbl.innerHTML = `<span class="jlabel__in"><b>${pin.name}</b><span>${pin.sub}</span></span>`;
    labelsEl.appendChild(lbl);
    pin.label = lbl;
    pin.len = pin.day != null ? (DAYS[pin.day].turn ?? DAYS[pin.day].end) : Infinity;
    if (pin.id === 'sri') pin.len = DAYS[0].end;
    if (pin.id === 'sxr') pin.len = total;
  });

  gsap.set([trail, trailMask], { strokeDasharray: total, strokeDashoffset: total });

  const dust = Array.from({ length: 40 }, () => el('circle', { class: 'dust', r: 0 }, dustG));
  let dustI = 0;

  // ---- day panel: rolling odometer digits, word-masked title, moons --------------------
  const num = $('#jNum');
  const name = $('#jName');
  const desc = $('#jDesc');
  const nightTxt = $('#jNight');
  const moons = [...$('#jMoons').children];
  const odo = $('#jOdo');
  const legs = $$('.jleg');
  // two digit reels, 0–9 each
  num.innerHTML = '<span class="drw"><span class="dr"><i>0</i><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i><i>6</i><i>7</i><i>8</i><i>9</i></span></span>'.repeat(2);
  const reels = $$('.dr', num);
  num.setAttribute('aria-hidden', 'true');
  const roll = (i, instant) => {
    const digs = String(i + 1).padStart(2, '0').split('').map(Number);
    reels.forEach((r, j) => {
      gsap.to(r, { yPercent: -digs[j] * 10, duration: instant ? 0 : 0.9 + j * 0.12, ease: 'expo.out' });
      if (!instant && !reduced) gsap.fromTo(r, { filter: 'blur(3px)' }, { filter: 'blur(0px)', duration: 0.7, ease: 'power2.out' });
    });
  };

  let active = -1;
  const setDay = (i) => {
    if (i === active) return;
    const dir = i > active ? 1 : -1;
    const first = active === -1;
    active = i;
    const d = DAYS[i];
    roll(i, first);
    const nt = $('#jNumTxt');
    if (nt) nt.textContent = `Day ${i + 1} of ${n}`;
    moons.forEach((m, j) => {
      const lit = j <= Math.min(i, 4);
      if (lit && !m.classList.contains('is-lit') && !reduced && !first) gsap.fromTo(m, { scale: 2.4 }, { scale: 1, duration: 0.9, ease: 'back.out(3)', delay: 0.25 + j * 0.03 });
      m.classList.toggle('is-lit', lit);
    });
    DAYS.forEach((dd, j) => gsap.to(dd.plan, { opacity: j === i ? 1 : 0, duration: 0.9, overwrite: true }));
    legs.forEach((l) => {
      const ld = +l.dataset.d;
      l.classList.toggle('is-now', ld === i);
      l.classList.toggle('is-done', ld < i);
    });
    PINS.forEach((p) => {
      p.g.classList.toggle('is-current', p.id === d.pin);
      p.label.classList.toggle('is-current', p.id === d.pin);
    });
    const cur = PINS.find((p) => p.id === d.pin);
    if (cur && !reduced) {
      const pulse = cur.g.querySelector('.pin__pulse');
      if (pulse) gsap.fromTo(pulse, { attr: { r: 10 }, opacity: 0.9 }, { attr: { r: 46 }, opacity: 0, duration: 1.4, ease: 'expo.out' });
    }
    gsap.timeline()
      .to([name, desc, nightTxt], { yPercent: first ? 0 : -60 * dir, opacity: first ? 1 : 0, duration: first ? 0 : 0.3, ease: 'power2.in', stagger: 0.03, overwrite: true })
      .add(() => {
        name.innerHTML = d.title.split(' ').map((w) => `<span class="jw"><span>${w}</span></span>`).join(' ');
        name.setAttribute('aria-label', d.title);
        desc.textContent = d.desc;
        nightTxt.textContent = d.night;
        gsap.set(name, { yPercent: 0, opacity: 1 });
        gsap.fromTo($$('.jw > span', name), { yPercent: 115, rotate: 4 * dir }, { yPercent: 0, rotate: 0, duration: 1, stagger: 0.05, ease: 'expo.out' });
      })
      .fromTo([desc, nightTxt], { yPercent: first ? 0 : 60 * dir, opacity: first ? 1 : 0 }, { yPercent: 0, opacity: 1, duration: first ? 0 : 0.8, ease: 'expo.out', stagger: 0.05 });
    // a warm flare on the film each time a new day begins
    if (dir > 0 && i > 0 && !reduced) {
      gsap.fromTo(stage.fx, { kick: 0.45 }, { kick: 0, duration: 1.4, ease: 'expo.out' });
      if (stage.postMat) gsap.fromTo(stage.postMat.uniforms.uLeak, { value: 0.9 }, { value: 0.32, duration: 2.2, ease: 'power2.out' });
    }
  };

  // ---- scroll → distance along the route, dwelling at each stop ------------------------
  const ease = gsap.parseEase('power2.inOut');
  const n = DAYS.length;
  let targetL = 0;
  let curL = 0;
  let angle = 0;
  let visible = false;
  let dayFromScroll = 0;
  let nightTarget = 0;
  let sunT = 0;
  let sleepTown = null;
  const jump = (day) => lenis.scrollTo(st.start + (0.03 + ((day + 0.5) / n) * 0.93) * (st.end - st.start), { duration: reduced ? 0 : 2 });
  const st = ScrollTrigger.create({
    trigger: '.journey',
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (self) => {
      const q = gsap.utils.clamp(0, 0.9999, (self.progress - 0.03) / 0.93) * n;
      const i = Math.floor(q);
      const d = DAYS[i];
      const t = gsap.utils.clamp(0, 1, (q - i - 0.14) / 0.72);
      if (d.turn != null) {
        // out to the destination, a breath there, then back
        const a = t < 0.45 ? ease(t / 0.45) * 0.5 : t < 0.55 ? 0.5 : 0.5 + ease((t - 0.55) / 0.45) * 0.5;
        targetL = a <= 0.5 ? d.start + (d.turn - d.start) * (a / 0.5) : d.turn + (d.end - d.turn) * ((a - 0.5) / 0.5);
      } else targetL = d.start + (d.end - d.start) * ease(t);
      dayFromScroll = i;
      // the map's own little day: it dawns over last night's town and
      // darkens over tonight's; the sun crosses east → west in between
      const dawn = i === 0 ? 0 : 1 - sstep(0, 0.12, q - i);
      const dusk = i === n - 1 ? 0 : sstep(0.88, 1, q - i);
      nightTarget = Math.max(dawn, dusk);
      sunT = Math.min(1, Math.max(0, q - i));
      sleepTown = dusk >= dawn ? d.sleep : DAYS[i - 1]?.sleep;
    },
  });
  ScrollTrigger.create({ trigger: '.journey', start: 'top bottom', end: 'bottom top', onToggle: (s) => { visible = s.isActive; if (!visible) onSpeed?.(0); } });

  // ---- camera rig: cover-fit viewBox dolly + CSS tilt; labels ride as billboards --------
  let mw = 1;
  let mh = 1;
  const measure = () => { mw = mapEl.clientWidth || 1; mh = mapEl.clientHeight || 1; mapEl.style.setProperty('--persp', `${Math.round(mw * 1.2)}px`); };
  measure();
  new ResizeObserver(measure).observe(mapEl);
  const cam = { x: W / 2, y: H / 2 + 10, z: 1, tilt: 0 };
  let spN = 0;
  let nightNow = 0;
  const labA = { v: 0 };
  const clouds = cloudEls.map((c, i) => ({ c, x: 140 + i * 200, y: 90 + ((i * 137) % 340), s: 0.75 + (i % 3) * 0.25 }));

  // first reveal: the panel rises, terrain fades up, roads draw themselves, pins drop
  const roads = [...roadsG.querySelectorAll('.journey__road')];
  roads.forEach((r) => { const L = r.getTotalLength(); gsap.set(r, { strokeDasharray: L, strokeDashoffset: L }); });
  gsap.set(['.pin', '.journey__lane', '#mapTerrain', '.map__hwy'], { opacity: 0 });
  gsap.set('.jlabel', { opacity: 0 });
  gsap.set(['.journey__now', '.journey__foot'], { opacity: 0, y: 36 });
  gsap.set(mapEl, { opacity: 0, y: 64, scale: 0.985 });
  gsap.set(['.jleg', '.journey__legline i'], { opacity: 0, y: 8 });
  const arc = $('.u-arc path');
  const arcLen = arc ? arc.getTotalLength() : 0;
  if (arc) gsap.set(arc, { strokeDasharray: arcLen, strokeDashoffset: arcLen });
  ScrollTrigger.create({
    trigger: '.journey',
    start: 'top 60%',
    once: true,
    onEnter: () => {
      const tl = gsap.timeline();
      tl.to(mapEl, { opacity: 1, y: 0, scale: 1, duration: 1.6, ease: 'expo.out' }, 0)
        .to('.journey__now', { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out' }, 0.15)
        .to('#mapTerrain', { opacity: 1, duration: 1.8, ease: 'power2.out' }, 0.5)
        .to('.map__hwy', { opacity: 1, duration: 1.2 }, 1.0)
        .to(roads, { strokeDashoffset: 0, duration: 2.2, stagger: 0.12, ease: 'expo.inOut' }, 0.9)
        .to('.journey__lane', { opacity: 1, duration: 1 }, 2.2)
        .to('.pin', { opacity: 1, duration: 0.4, stagger: 0.1 }, 1.4)
        .fromTo('.pin__core', { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 1, stagger: 0.1, ease: 'back.out(2)' }, 1.4)
        .to(labA, { v: 1, duration: 1.4, ease: 'power2.out' }, 2.0)
        .fromTo('.jlabel__in', { y: 16 }, { y: 0, duration: 1, stagger: 0.1, ease: 'expo.out' }, 2.0)
        .to(['.jleg', '.journey__legline i'], { opacity: 1, y: 0, duration: 0.6, stagger: 0.05 }, 1.5)
        .to('.journey__foot', { opacity: 1, y: 0, duration: 1, ease: 'expo.out' }, 2.3)
        .add(() => setDay(0), 1.6);
      if (arc) tl.to(arc, { strokeDashoffset: 0, duration: 1.5, ease: 'power2.inOut' }, 0.8);
    },
  });

  let frame = 0;
  gsap.ticker.add((time) => {
    if (!visible) return;
    frame++;
    const prev = curL;
    curL += (targetL - curL) * 0.075;
    const speed = Math.abs(curL - prev);
    onSpeed?.(Math.min(1, speed / 6));
    const p = route.getPointAtLength(curL);
    const a = route.getPointAtLength(Math.min(total, curL + 4));
    const b = route.getPointAtLength(Math.max(0, curL - 4));
    if (Math.abs(a.x - b.x) + Math.abs(a.y - b.y) > 0.5) {
      const target = (Math.atan2(a.y - b.y, a.x - b.x) * 180) / Math.PI;
      const diff = ((target - angle + 540) % 360) - 180;
      angle += diff * 0.15;
    }
    car.setAttribute('transform', `translate(${p.x.toFixed(2)} ${p.y.toFixed(2)}) rotate(${angle.toFixed(2)})`);
    const bump = Math.min(0.9, speed * 0.25) * Math.sin(time * 48);
    body.setAttribute('transform', `translate(0 ${bump.toFixed(2)})`);

    gsap.set([trail, trailMask], { strokeDashoffset: total - curL });
    flow.style.strokeDashoffset = `${(-time * 60).toFixed(1)}`;
    odo.style.transform = `scaleX(${(curL / total).toFixed(4)})`;

    // camera: overview before and after the drive, a low tilted chase while it runs
    spN += (Math.min(1, speed / 3) - spN) * 0.05;
    const prog = st.progress;
    const w = reduced ? 0 : sstep(0, 0.055, prog) * (1 - sstep(0.955, 1, prog));
    const rad0 = (angle * Math.PI) / 180;
    const look = 70 * spN;
    const fz = (mobile() ? 2.6 : 1.75) + (1 - spN) * 0.35;
    const ft = (mobile() ? 30 : 42) - spN * 8;
    const tx = W / 2 + (p.x + Math.cos(rad0) * look - W / 2) * w;
    const ty = H / 2 + 10 + (p.y + Math.sin(rad0) * look + 26 - (H / 2 + 10)) * w;
    const tz = 1 + (fz - 1) * w;
    const tt = ft * w;
    const e = reduced ? 1 : 0.05;
    cam.x += (tx - cam.x) * e;
    cam.y += (ty - cam.y) * e;
    cam.z *= (tz / cam.z) ** (e * 1.2);
    cam.tilt += (tt - cam.tilt) * e;
    const asp = mw / mh;
    const bw = asp >= W / H ? H * asp : W;
    const bh = bw / asp;
    const vb = { w: bw / cam.z, h: bh / cam.z };
    const clampC = (c, half, size) => (half * 2 >= size ? size / 2 : Math.min(size - half + 40, Math.max(half - 40, c)));
    vb.x = clampC(cam.x, vb.w / 2, W) - vb.w / 2;
    vb.y = clampC(cam.y, vb.h / 2, H) - vb.h / 2;
    svg.setAttribute('viewBox', `${vb.x.toFixed(2)} ${vb.y.toFixed(2)} ${vb.w.toFixed(2)} ${vb.h.toFixed(2)}`);
    const aRad = (cam.tilt * Math.PI) / 180;
    const cos = Math.max(0.45, Math.cos(aRad));
    const os = 1 / cos;
    const persp = mw * 1.2;
    svg.style.transform = `scale(${os.toFixed(4)}) rotateX(${cam.tilt.toFixed(2)}deg)`;
    const project = (x, y) => {
      const px = ((x - vb.x) / vb.w - 0.5) * mw;
      const py = ((y - vb.y) / vb.h - 0.5) * mh;
      const f = persp / (persp - py * os * Math.sin(aRad));
      return [px * os * f, py * cos * os * f];
    };

    // labels stay upright like map UI; fade towards the frame edge
    PINS.forEach((pin) => {
      const [sx, sy] = project(pin.x, pin.y);
      const edge = Math.max(Math.abs(sx) / (mw / 2), Math.abs(sy) / (mh / 2));
      const op = (1 - sstep(0.82, 1.02, edge)) * labA.v;
      pin.label.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0)`;
      pin.label.style.opacity = op.toFixed(3);
      pin.label.style.pointerEvents = op < 0.15 || pin.day == null ? 'none' : 'auto';
      const reached = curL >= pin.len - 4;
      pin.g.classList.toggle('is-reached', reached);
      pin.label.classList.toggle('is-reached', reached);
    });

    // light: the sun crosses the valley each day; at dusk tonight's town glows,
    // the ground falls to night and the headlights take over
    nightNow += (nightTarget - nightNow) * 0.06;
    night.style.opacity = (nightNow * 0.62).toFixed(3);
    sun.setAttribute('cx', (W * (1.05 - sunT * 1.1)).toFixed(1));
    sun.setAttribute('cy', (150 - Math.sin(sunT * Math.PI) * 110).toFixed(1));
    sun.style.opacity = ((1 - nightNow) * 0.85).toFixed(3);
    Object.entries(towns).forEach(([k, g]) => { g.style.opacity = (k === sleepTown ? nightNow : 0).toFixed(3); });
    beam.style.opacity = ((0.35 + nightNow * 0.65) * sstep(0.05, 0.5, spN)).toFixed(3);
    halo.setAttribute('cx', p.x.toFixed(1));
    halo.setAttribute('cy', p.y.toFixed(1));
    halo.style.opacity = (0.22 + nightNow * 0.55).toFixed(3);

    // clouds drift between camera and ground — nearer plane, more parallax
    clouds.forEach((cl, i) => {
      cl.x += 0.12 + i * 0.03;
      if (cl.x > W + 220) cl.x = -220;
      const [sx, sy] = project(cl.x, cl.y);
      cl.c.style.transform = `translate3d(${(sx * 1.4).toFixed(1)}px, ${(sy * 1.4).toFixed(1)}px, 0) scale(${(cl.s * cam.z * 0.8).toFixed(3)})`;
      cl.c.style.opacity = (w * 0.5 * (1 - nightNow * 0.6)).toFixed(3);
    });

    if (active !== -1) setDay(dayFromScroll);

    if (!reduced && speed > 0.25 && frame % 2 === 0) {
      const rad = (angle * Math.PI) / 180;
      const dx = Math.cos(rad);
      const dy = Math.sin(rad);
      const side = (Math.random() - 0.5) * 12;
      const cx = p.x - dx * 20 - dy * side;
      const cy = p.y - dy * 20 + dx * side;
      const c = dust[dustI++ % dust.length];
      gsap.killTweensOf(c);
      gsap.fromTo(c,
        { attr: { cx, cy, r: 2 }, opacity: 0.5 },
        { attr: { cx: cx - dx * (10 + Math.random() * 18), cy: cy - dy * (10 + Math.random() * 18) - 6, r: 6 + Math.random() * 7 }, opacity: 0, duration: 1.3, ease: 'power2.out' });
    }
  });

  // labels and leg chips jump the drive to their day
  labelsEl.addEventListener('click', (e) => {
    const lbl = e.target.closest('.jlabel');
    const pin = PINS.find((p) => p.label === lbl);
    if (pin?.day != null) jump(pin.day);
  });
  $('#jLegline')?.addEventListener('click', (e) => {
    const b = e.target.closest('.jleg');
    if (b) jump(+b.dataset.d);
  });
  svg.dataset.ready = '1';
}

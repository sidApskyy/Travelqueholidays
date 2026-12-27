import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { Stage } from './scene.js';
import { FallbackStage } from './fallback.js';
import { buildReviews } from './reviews.js';
import { buildSound } from './sound.js';
import { buildFaq, buildWall, buildNext, buildNav, buildGallery, cutCover, cutReveal, readCut } from './modules.js';
import { buildJournal } from './journal.js';
import { FILMS, REEL } from './films.js';

gsap.registerPlugin(ScrollTrigger);
gsap.config({ nullTargetWarn: false }); // one engine, many pages: a scene that is absent is simply skipped

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const isTouch = matchMedia('(hover: none), (pointer: coarse)').matches;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ------------------------------------------------------------------ */
/* Text splitting                                                      */
/* ------------------------------------------------------------------ */
function splitChars(el) {
  // screen readers get the plain words; the animated letters are presentation only
  const text = el.textContent.trim();
  const words = text.split(/\s+/);
  el.innerHTML = `<span class="sr-only">${text.replace(/&/g, '&amp;')}</span><span aria-hidden="true">${words
    .map((w) => `<span class="chw">${[...w].map((c) => `<span class="ch">${c.replace('&', '&amp;')}</span>`).join('')}</span>`)
    .join(' ')}</span>`;
  return $$('.ch', el);
}
function splitLines(el) {
  el.innerHTML = el.innerHTML
    .split(/<br\s*\/?>/i)
    .map((p) => `<span class="ln"><span>${p.trim()}</span></span>`)
    .join('');
  return $$('.ln > span', el);
}
function splitWords(el) {
  // gold serif words are declared on the element: data-keys="kashmir,wake"
  const KEY_WORDS = (el.dataset.keys || '').toLowerCase().split(',').filter(Boolean);
  const isKey = (w) => KEY_WORDS.includes(w.toLowerCase().replace(/[^a-z0-9']/g, ''));
  el.innerHTML = el.textContent
    .trim()
    .split(/\s+/)
    .map((w) => `<span class="wd${isKey(w) ? ' is-key' : ''}">${w}</span>`)
    .join(' ');
  return $$('.wd', el);
}

$$('[data-chars]').forEach(splitChars);
$$('[data-lines]').forEach(splitLines);
$$('[data-words]').forEach(splitWords);

/* ------------------------------------------------------------------ */
/* WebGL stage                                                         */
/* ------------------------------------------------------------------ */
const SOURCES = FILMS.map((_, i) => `/videos/v${i + 1}.mp4`);
// the reel's scroll length follows its film count (~20vh per film)
$('.reel')?.style.setProperty('--n', REEL.length);
$$('.reel__total').forEach((el) => { el.textContent = `/ ${REEL.length}`; });
ScrollTrigger.config({ ignoreMobileResize: true });
const makeStage = () => {
  const args = [$('#gl'), SOURCES, +$('.hero').dataset.video];
  try {
    if (import.meta.env.DEV && location.search.includes('nogl')) throw new Error('forced fallback (?nogl)');
    return new Stage(...args);
  } catch (err) {
    console.warn('WebGL unavailable, using video fallback', err);
    return new FallbackStage(...args);
  }
};
const stage = makeStage();
const card = stage.card;
stage.reduced = reduced;


/* ------------------------------------------------------------------ */
/* Smooth scroll                                                       */
/* ------------------------------------------------------------------ */
const lenis = new Lenis({ lerp: reduced ? 1 : 0.105, smoothWheel: !reduced, wheelMultiplier: 1.0, touchMultiplier: 1.4 });
lenis.stop();
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((t) => {
  lenis.raf(t * 1000);
  stage.update(t, reduced ? 0 : lenis.velocity || 0);
});
gsap.ticker.lagSmoothing(0);
if (import.meta.env.DEV) Object.assign(window, { __stage: stage, __lenis: lenis });


/* ------------------------------------------------------------------ */
/* Card choreography: one portrait film reel travelling through 3D     */
/* ------------------------------------------------------------------ */
const PROPS = ['x', 'y', 'w', 'h', 'rx', 'ry', 'rz', 'radius', 'dim', 'alpha', 'zoom', 'bgDim', 'snow'];
// the WebGL stage owns a viewport that ignores mobile address-bar resizes
const vw = () => stage.vw;
const vh = () => stage.vh;
const narrow = () => vw() < 1100;
const phone = () => vw() < 820;
// phones: text scenes hand the screen to the words (card steps out, film dims behind);
// the chapters scene frames its film as a wide letterboxed window above the text
const away = (bgDim, extra = {}) => ({ ...portrait(0.5, 0, -vh() * 0.06, 0, 0, 0.5), alpha: 0, zoom: 1.08, bgDim, snow: 0.5, ...extra });
// the window fills the gap between the chapter index and the tallest chapter text,
// measured once per layout (scroll-independent offsets inside the pinned screen)
let destGap = null;
const measureDestGap = () => {
  const sticky = $('.dest .sticky');
  const idx = $('.dest__index');
  if (!sticky || !idx) return (destGap = null);
  const s = sticky.getBoundingClientRect();
  const top = idx.getBoundingClientRect().bottom - s.top + 18;
  const text = Math.max(...$$('.dest .chap').map((c) => {
    const k = [...c.children];
    return k.length ? k[k.length - 1].getBoundingClientRect().bottom - k[0].getBoundingClientRect().top : 0;
  }));
  const bottom = sticky.clientHeight - parseFloat(getComputedStyle(sticky).paddingBottom) - text - 22;
  destGap = { top, h: Math.max(vh() * 0.16, bottom - top) };
};
const frame = (extra = {}) => {
  if (!destGap) measureDestGap();
  const g = destGap || { top: vh() * 0.2, h: vh() * 0.3 };
  return { x: 0, y: vh() / 2 - (g.top + g.h / 2), w: vw() - 40, h: g.h, rx: 0, ry: 0, rz: 0, radius: 16, dim: 0.06, alpha: 1, zoom: 1, bgDim: 0.8, snow: 0.4, ...extra };
};

const full = (dim, extra = {}) => ({ x: 0, y: 0, w: vw(), h: vh(), rx: 0, ry: 0, rz: 0, radius: 0, dim, alpha: 1, zoom: 1, bgDim: 0.5, snow: 0.7, ...extra });
const portrait = (hf, x, y, ry, rz, dim, extra = {}) => {
  let h = vh() * hf;
  let w = h * 0.5625;
  const maxW = vw() * (narrow() ? 0.82 : 0.34);
  if (w > maxW) { w = maxW; h = w / 0.5625; }
  return { x, y, w, h, rx: 0, ry, rz, radius: Math.max(14, w * 0.05), dim, alpha: 1, zoom: 1, bgDim: 0.42, snow: 0.55, ...extra };
};

/* small per-page offsets for the hero-end card pose (fractions of vw/vh, radians) */
const HERO_END_TW = {
  'kashmir-srinagar': { y: 0.012, ry: -0.05 },
  'kashmir-gulmarg': { y: -0.008, ry: 0.07, rz: -0.015 },
  'kashmir-pahalgam': { x: -0.02, ry: 0.04 },
  'kashmir-sonamarg': { y: 0.015, ry: -0.03 },
  'kashmir-classic-5-nights-6-days': { x: 0.02, rz: 0.02 },
  'kashmir-honeymoon': { y: 0.01, ry: -0.08, rz: 0.02 },
  'family-holidays': { y: -0.01, ry: 0.05 },
  'group-holidays': { x: -0.015, ry: -0.06 },
  gallery: { ry: 0.03 },
  reviews: { rz: -0.02 },
  'about-us': { ry: 0.06, y: 0.008 },
  contact: { ry: -0.04 },
};

const STATES = {
  intro: () => ({ ...portrait(0.34, 0, 0, 0, 0.12, 0), alpha: 0, zoom: 1.3 }),
  hero: () => full(0.4, { snow: 0.9 }),
  heroEnd: () => {
    const p = narrow()
      ? portrait(0.62, 0, vh() * 0.02, -0.18, 0.03, 0.3)
      : portrait(0.76, vw() * 0.25, -vh() * 0.01, -0.34, 0.05, 0.06);
    // each page's card settles at its own angle — the pose is part of the signature
    const tw = HERO_END_TW[document.body.dataset.page || 'home'];
    if (tw) { p.x += (tw.x || 0) * vw(); p.y += (tw.y || 0) * vh(); p.ry += tw.ry || 0; p.rz += tw.rz || 0; }
    return p;
  },
  manifesto: () => (phone() ? away(0.74) : narrow()
    ? portrait(0.66, 0, 0, 0.16, -0.02, 0.45, { bgDim: 0.6 })
    : portrait(0.8, vw() * 0.29, 0, -0.2, -0.025, 0, { bgDim: 0.5 })),
  dest: () => (phone() ? frame() : narrow()
    ? portrait(0.6, 0, vh() * 0.08, 0, 0, 0.3, { bgDim: 0.35 })
    : portrait(0.84, vw() * 0.25, -vh() * 0.02, -0.14, 0.0, 0, { bgDim: 0.32, snow: 0.4 })),
  journey: () => full(0.76, { snow: 0.45, bgDim: 0.7 }),
  packages: () => (phone() ? away(0.76) : narrow()
    ? portrait(0.6, 0, 0, 0.22, 0, 0.55, { bgDim: 0.7 })
    : portrait(0.78, -vw() * 0.32, 0, 0.34, -0.035, 0.04, { bgDim: 0.6, snow: 0.35 })),
  journal: () => away(0.85, { snow: 1 }),
  why: () => full(0.64, { snow: 0.9, bgDim: 0.62 }),
  reel: () => ({ ...portrait(0.5, 0, -vh() * 0.03, 0, 0, 0.2, { bgDim: 0.74, snow: 0.6 }), alpha: 0 }),
  gallerySheet: () => phone() ? away(0.7) : portrait(0.6, 0, vh() * 0.04, 0.1, 0, 0.4, { bgDim: 0.55, snow: 0.6 }),
  reviews: () => (phone() ? full(0.82, { snow: 0.45, bgDim: 0.8 }) : full(0.7, { snow: 0.55, bgDim: 0.6 })),
  booking: () => (phone() ? away(0.72) : narrow()
    ? portrait(0.62, 0, 0, 0.1, 0, 0.55, { bgDim: 0.7 })
    : portrait(0.8, vw() * 0.3, 0, -0.32, 0.02, 0.0, { bgDim: 0.55 })),
  plan: () => full(0.5, { snow: 1 }),
  next: () => full(0.46, { snow: 0.85, bgDim: 0.4 }),
  legal: () => full(0.84, { snow: 0.3, bgDim: 0.84 }),
};
Object.assign(card, STATES.intro());

let cardLive = false;
let day = 0; // page progress as time of day, 0 = first light, 1 = night
function buildCardTimeline() {
  // The card's pose is a pure function of scroll position: piecewise blends between
  // section states, eased towards each frame. No competing tweens, so jumps never desync.
  const inOut = gsap.parseEase('power1.inOut');
  // read from the page: <section data-card="pose"> blends from the previous section's pose;
  // a pinned opener also declares data-card-from and scrubs across its own height
  const defs = $$('main > section[data-card]').map((el, i, all) => [
    el,
    el.dataset.cardFrom || (i ? all[i - 1].dataset.card : 'hero'),
    el.dataset.card,
    'cardFrom' in el.dataset,
  ]).filter(([, from, to]) => STATES[from] && STATES[to]);
  let segs = [];
  const measure = () => {
    const y0 = window.scrollY;
    segs = defs.map(([el, from, to, pinned]) => {
      const top = el.getBoundingClientRect().top + y0;
      return pinned
        ? { from, to, start: top, end: top + el.offsetHeight - vh(), ease: (x) => x }
        : { from, to, start: top - vh(), end: top - vh() * 0.15, ease: inOut };
    });
  };
  measure();
  ScrollTrigger.addEventListener('refresh', measure);
  ScrollTrigger.addEventListener('refresh', () => { destGap = null; });

  let first = true;
  gsap.ticker.add(() => {
    if (!cardLive) return;
    const y = window.scrollY;
    let from = STATES.hero();
    let to = from;
    let p = 0;
    for (const sg of segs) {
      const q = (y - sg.start) / (sg.end - sg.start);
      if (q <= 0) break;
      from = STATES[sg.from]();
      to = STATES[sg.to]();
      p = sg.ease(Math.min(1, q));
    }
    const k = first ? 1 : 0.14;
    first = false;
    for (const key of PROPS) card[key] += (from[key] + (to[key] - from[key]) * p - card[key]) * k;
  });
}

/* ------------------------------------------------------------------ */
/* Video routing per section                                           */
/* ------------------------------------------------------------------ */
function buildVideoRouting() {
  // fetch each film about a screen and a half before its scene arrives
  $$('main [data-video]').forEach((el) => {
    const sec = el.closest('section');
    const st = ScrollTrigger.create({
      trigger: sec, start: 'top 250%', end: 'bottom -150%',
      // jumps fly past scenes; only fetch if we are still near this one once things settle
      onToggle: (s) => s.isActive && setTimeout(() => st.isActive && stage.ensure(+el.dataset.video), 350),
    });
  });
  $$('main > section[data-video]').forEach((sec) => {
    ScrollTrigger.create({
      trigger: sec,
      start: 'top 55%',
      end: 'bottom 55%',
      onToggle: (self) => self.isActive && stage.setVideo(+sec.dataset.video),
    });
  });
}

/* ------------------------------------------------------------------ */
/* Section progress HUD                                                */
/* ------------------------------------------------------------------ */
function buildHud() {
  const num = $('#progNum');
  const name = $('#progName');
  const sections = $$('main > section[data-section]');
  sections.forEach((sec, i) => {
    ScrollTrigger.create({
      trigger: sec,
      start: 'top 50%',
      end: 'bottom 50%',
      onToggle: (self) => {
        if (!self.isActive) return;
        num.textContent = String(i).padStart(2, '0');
        gsap.fromTo(name, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6, ease: 'expo.out' });
        name.textContent = sec.dataset.section;
      },
    });
  });
  gsap.to('#progLine', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } });

  // the scroll is one day in Kashmir: first light at the top, blue hour at the planner
  const time = $('#progTime');
  const sun = $('#progSun');
  const PHASES = [[0.12, 'First light'], [0.4, 'Morning'], [0.62, 'Afternoon'], [0.83, 'Golden hour'], [0.95, 'Blue hour'], [1.01, 'Night']];
  let lastMin = -1;
  gsap.ticker.add(() => {
    const max = ScrollTrigger.maxScroll(window) || 1;
    day += (gsap.utils.clamp(0, 1, window.scrollY / max) - day) * 0.08;
    stage.setDaylight?.(day);
    const mins = Math.round(340 + day * 900);
    if (mins === lastMin) return;
    lastMin = mins;
    const hh = String(Math.floor(mins / 60)).padStart(2, '0');
    const mm = String(mins % 60).padStart(2, '0');
    time.textContent = `${hh}:${mm} · ${PHASES.find(([at]) => day < at)[1]}`;
    sun.style.setProperty('--d', day.toFixed(3));
  });
  ScrollTrigger.create({
    start: () => vh() * 0.6,
    end: () => ScrollTrigger.maxScroll(window) + 200,
    onToggle: (self) => {
      $('.progress').classList.toggle('is-visible', self.isActive);
      $('.wa-float').classList.toggle('is-visible', self.isActive);
    },
  });
  // the planner and footer carry their own WhatsApp links — the float steps aside there
  const planEl = $('#plan');
  if (planEl && $('.wa-float')) ScrollTrigger.create({
    trigger: planEl, start: 'top 70%', end: 'max',
    onToggle: (s) => $('.wa-float').classList.toggle('is-hidden', s.isActive),
  });
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */
/* each page opens its hero differently — the title is the page's signature */
const HERO_IN = {
  srinagar: { xPercent: -34, yPercent: 18, ease: 'power3.out', dur: 1.5 },          // current, like water
  gulmarg: { yPercent: -118, rotate: -5, ease: 'power4.out', dur: 1.7 },           // snow settles from above
  pahalgam: { xPercent: 120, ease: 'expo.out', dur: 1.4 },                         // streams in from the valley side
  sonamarg:{ yPercent: 46, opacity: 0, ease: 'power2.out', dur: 1.9, stagger: 0.05 }, // slow, golden
  'kashmir-classic-5-nights-6-days': { scaleY: 0, yPercent: 0, ease: 'expo.out', dur: 1.5 }, // letters grow
  'kashmir-honeymoon': { yPercent: 30, filter: 'blur(12px)', ease: 'power3.out', dur: 1.8 }, // focus pull
  'family-holidays': { yPercent: 70, scale: 0.3, ease: 'back.out(1.8)', dur: 1.3 }, // playful pop
  'group-holidays': { yPercent: 210, rotate: 9, ease: 'power4.inOut', dur: 1.15 }, // dramatic drop
  gallery: 'develop', reviews: 'wipe', 'about-us': 'ink', contact: 'fade', privacy: 'fade',
};

function heroIntro() {
  const tl = gsap.timeline();
  tl.to(card, { ...STATES.hero(), duration: 2.2, ease: 'expo.inOut', onComplete: () => { cardLive = true; } }, 0);
  const page = document.body.dataset.page || 'home';
  const v = HERO_IN[page] || { yPercent: 115, rotate: 6, ease: 'expo.out', dur: 1.5 };
  if (v === 'develop' || v === 'wipe') {
    // the headline itself develops / wipes in like film
    tl.set('.hero__title', { clipPath: v === 'develop' ? 'inset(49% 0% 49% 0%)' : 'inset(0% 100% 0% 0%)' })
      .to('.hero__title', { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.7, ease: 'expo.inOut' }, 1.15);
  } else {
    const from = { yPercent: v.yPercent ?? 0, ease: v.ease, duration: v.dur, stagger: v.stagger ?? 0.022 };
    if (v.xPercent != null) from.xPercent = v.xPercent;
    if (v.rotate != null) from.rotate = v.rotate;
    if (v.scale != null) from.scale = v.scale;
    if (v.opacity != null) from.opacity = v.opacity;
    if (v.filter) from.filter = v.filter;
    if (v.scaleY != null) { from.scaleY = v.scaleY; gsap.set('.hero__title .ch', { transformOrigin: '50% 100%' }); }
    tl.from('.hero__title .ch', from, 1.1)
      .to('.hero__title .ch', { clearProps: 'filter' }, 2.9);
  }
  tl.from('.hero__eyebrow', { opacity: 0, x: -30, duration: 1.2, ease: 'expo.out' }, 1.5)
    .from('.hero__foot > *', { opacity: 0, y: 30, duration: 1.2, stagger: 0.1, ease: 'expo.out' }, 1.7)
    .from('.hero__stats li', { opacity: 0, y: 24, duration: 1.1, stagger: 0.08, ease: 'expo.out' }, 1.8)
    .from('.header', { opacity: 0, y: -20, duration: 1.2, ease: 'expo.out' }, 1.6)
    .from('.scrollcue', { opacity: 0, duration: 1 }, 2.2)
    .from('.badge', { opacity: 0, scale: 0.6, rotate: -90, duration: 1.6, ease: 'expo.out' }, 1.9);
  return tl;
}

function buildHeroScroll() {
  const tl = gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom bottom', scrub: true } });
  tl.to('.hero__row--1', { xPercent: -14, ease: 'none' }, 0)
    .to('.hero__row--2', { xPercent: 8, ease: 'none' }, 0)
    .to('.hero__row--3', { xPercent: -6, ease: 'none' }, 0)
    .to('.hero__title', { opacity: 0, yPercent: -8, ease: 'power1.in' }, 0.35)
    .to('.hero__foot, .hero__eyebrow, .hero__stats, .scrollcue, .badge', { opacity: 0, y: -40, ease: 'power1.in' }, 0.1);
}

/* ------------------------------------------------------------------ */
/* Manifesto word-by-word light                                        */
/* ------------------------------------------------------------------ */
function buildManifesto() {
  $$('.manifesto__text').forEach((el) => gsap.to($$('.wd', el), {
    opacity: 1,
    stagger: 0.08,
    ease: 'none',
    scrollTrigger: { trigger: el, start: 'top 78%', end: 'bottom 40%', scrub: true },
  }));
  $$('.manifesto__sig').forEach((el) => gsap.from(el.children, { opacity: 0, y: 20, stagger: 0.1, scrollTrigger: { trigger: el, start: 'top 90%', end: 'top 70%', scrub: true } }));
}

/* ------------------------------------------------------------------ */
/* Destinations: pinned chapters, shader-swapped films                 */
/* ------------------------------------------------------------------ */
function buildDestinations() {
  const chaps = $$('.chap');
  const idxItems = $$('#destIndex li');
  const n = chaps.length;
  if (!n) return;
  let active = -1;

  const show = (i, dir = 1) => {
    if (i === active) return;
    const prev = chaps[active];
    const next = chaps[i];
    active = i;
    idxItems.forEach((li, j) => li.classList.toggle('is-active', j === i));
    chaps.forEach((c, j) => c.classList.toggle('is-active', j === i));

    if (prev) {
      gsap.to(prev.querySelectorAll('.ch'), { yPercent: -110 * dir, duration: 0.7, stagger: 0.012, ease: 'expo.in', overwrite: true });
      gsap.to(prev.querySelectorAll('.chap__num, .chap__desc, .chap__tags, .link-u'), {
        opacity: 0, y: -20 * dir, duration: 0.5, ease: 'power2.in', overwrite: true,
        onComplete: () => gsap.set(prev, { visibility: 'hidden' }),
      });
    }
    gsap.set(next, { visibility: 'visible' });
    gsap.fromTo(next.querySelectorAll('.ch'), { yPercent: 110 * dir }, { yPercent: 0, duration: 1.2, stagger: 0.018, ease: 'expo.out', delay: prev ? 0.45 : 0, overwrite: true });
    gsap.fromTo(next.querySelectorAll('.chap__num, .chap__desc, .chap__tags, .link-u'), { opacity: 0, y: 30 * dir }, { opacity: 1, y: 0, duration: 1, stagger: 0.08, ease: 'expo.out', delay: prev ? 0.6 : 0.1, overwrite: true });

    const r = $('.dest').getBoundingClientRect();
    if (r.top < vh() * 0.6 && r.bottom > vh() * 0.45) stage.setVideo(+next.dataset.video);
    if (prev && !reduced) gsap.fromTo(stage.fx, { kick: 1 }, { kick: 0, duration: 1.6, ease: 'expo.out' });
  };

  chaps.forEach((c) => gsap.set(c, { visibility: 'hidden' }));

  const st = ScrollTrigger.create({
    trigger: '.dest',
    start: 'top top',
    end: 'bottom bottom',
    onEnter: () => show(Math.max(active, 0)),
    onEnterBack: () => show(Math.max(active, 0)),
    onUpdate: (self) => {
      gsap.set('#destBar', { scaleX: self.progress });
      const i = Math.min(n - 1, Math.floor(self.progress * n));
      if (i !== active) show(i, i > active ? 1 : -1);
    },
  });
  // reveal first chapter as section approaches
  ScrollTrigger.create({ trigger: '.dest', start: 'top 40%', onEnter: () => active < 0 && show(0), once: true });

  idxItems.forEach((li, i) => li.addEventListener('click', () => {
    const y = st.start + ((i + 0.5) / n) * (st.end - st.start);
    lenis.scrollTo(y, { duration: 1.6 });
  }));
}

/* ------------------------------------------------------------------ */
/* Packages                                                            */
/* ------------------------------------------------------------------ */
function buildPackages() {
  if (!$('.pk')) return;
  gsap.fromTo('.pk',
    { y: 140, rotateX: -22, clipPath: 'inset(100% 0% 0% 0% round 22px)' },
    {
      y: 0, rotateX: 0, clipPath: 'inset(0% 0% 0% 0% round 22px)', stagger: 0.15, duration: 1.6, ease: 'expo.out',
      scrollTrigger: { trigger: '.pk-grid', start: 'top 85%' },
      onComplete: () => gsap.set('.pk', { clearProps: 'clipPath' }),
    });

  if (isTouch) return;
  $$('[data-tilt]').forEach((el) => {
    const rx = gsap.quickTo(el, 'rotateX', { duration: 0.8, ease: 'power3.out' });
    const ry = gsap.quickTo(el, 'rotateY', { duration: 0.8, ease: 'power3.out' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      rx((0.5 - py) * 14);
      ry((px - 0.5) * 16);
      el.style.setProperty('--gx', `${px * 100}%`);
      el.style.setProperty('--gy', `${py * 100}%`);
    });
    el.addEventListener('pointerleave', () => { rx(0); ry(0); });
  });
}

/* ------------------------------------------------------------------ */
/* Giant typographic dividers, skewed by scroll velocity               */
/* ------------------------------------------------------------------ */
function buildBiglines() {
  const lines = $$('.bigline');
  lines.forEach((el) => {
    const dir = +el.dataset.dir;
    gsap.fromTo(el.firstElementChild, { xPercent: dir < 0 ? 0 : -30 }, {
      xPercent: dir < 0 ? -30 : 0,
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });
  let skew = 0;
  gsap.ticker.add(() => {
    if (reduced) return;
    skew += (gsap.utils.clamp(-14, 14, (lenis.velocity || 0) * -0.3) - skew) * 0.12;
    lines.forEach((l) => l.style.setProperty('--skew', `${skew.toFixed(2)}deg`));
  });
}

/* ------------------------------------------------------------------ */
/* Label decode / scramble                                             */
/* ------------------------------------------------------------------ */
function buildScramble() {
  const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/·—';
  $$('main .label').forEach((el) => {
    const final = el.textContent;
    el.style.minWidth = `${el.offsetWidth}px`;
    const run = () => {
      const o = { p: 0 };
      gsap.to(o, {
        p: 1,
        duration: 1.2,
        ease: 'power2.out',
        onUpdate: () => {
          const n = Math.floor(o.p * final.length);
          let s = '';
          for (let i = 0; i < final.length; i++) {
            const c = final[i];
            s += i < n || ' ()·&/'.includes(c) ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0];
          }
          el.textContent = s;
        },
        onComplete: () => { el.textContent = final; },
      });
    };
    ScrollTrigger.create({ trigger: el, start: 'top 92%', onEnter: run, onEnterBack: run });
  });
}

/* ------------------------------------------------------------------ */
/* Cinematic letterbox for full-bleed scenes                           */
/* ------------------------------------------------------------------ */
function buildLetterbox() {
  const bars = $$('.letterbox > i');
  const spans = $$('.letterbox span');
  const scene = $('#lbScene');
  const scenes = $$('main > section[data-section]');
  const live = new Set();
  let open = false;
  // back-to-back full-bleed scenes share one set of bars instead of blinking shut between them
  const update = () => {
    const on = live.size > 0;
    if (on) scene.textContent = [...live].pop();
    if (on === open) return;
    open = on;
    gsap.to(bars, { scaleY: on ? 1 : 0, duration: 1.2, ease: 'expo.inOut', overwrite: true });
    gsap.to(spans, { opacity: on ? 1 : 0, duration: 0.6, delay: on ? 0.6 : 0, overwrite: true });
  };
  $$('main > section[data-letterbox]').forEach((sec) => {
    const n = String(scenes.indexOf(sec)).padStart(2, '0');
    const label = `Scene ${n} — ${sec.dataset.letterbox}`;
    ScrollTrigger.create({
      trigger: sec,
      start: 'top 30%',
      end: 'bottom 70%',
      onToggle: (st) => {
        live.delete(label);
        if (st.isActive) live.add(label);
        update();
      },
    });
  });
}

/* ------------------------------------------------------------------ */
/* Film reel: all sixteen films on a curved 3D strip                     */
/* ------------------------------------------------------------------ */
function buildReel() {
  const sec = $('.reel');
  if (!sec) return;
  const num = $('#reelNum');
  const title = $('#reelTitle');
  const place = $('#reelPlace');
  const bar = $('#reelBar');
  const reel = stage.reel;
  const last = REEL.length - 1;
  let target = 0;
  let active = -1;
  let visible = false;

  const setFilm = (i) => {
    if (i === active) return;
    const dir = i > active ? 1 : -1;
    active = i;
    stage.setVideo(REEL[i]);
    gsap.timeline({ defaults: { overwrite: true } })
      .to([num, title, place], { yPercent: -70 * dir, opacity: 0, duration: 0.25, ease: 'power2.in', stagger: 0.02 })
      .add(() => {
        num.textContent = String(i + 1).padStart(2, '0');
        [title.textContent, place.textContent] = FILMS[REEL[i]];
      })
      .fromTo([num, title, place], { yPercent: 70 * dir, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.7, ease: 'expo.out', stagger: 0.04 });
  };

  ScrollTrigger.create({ trigger: sec, start: 'top bottom', end: 'bottom top', onToggle: (s) => { visible = s.isActive; if (!visible) reel.alpha = 0; } });
  ScrollTrigger.create({
    trigger: sec,
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (self) => { target = gsap.utils.clamp(0, 1, (self.progress - 0.03) / 0.94) * last; },
  });
  gsap.fromTo('.reel__cap, .reel__bar', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: sec, start: 'top 25%', toggleActions: 'play none none reverse' } });

  gsap.ticker.add(() => {
    if (!visible) return;
    const r = sec.getBoundingClientRect();
    const h = vh();
    const aIn = gsap.utils.clamp(0, 1, (h * 0.7 - r.top) / (h * 0.55));
    const aOut = gsap.utils.clamp(0, 1, (r.bottom - h * 0.4) / (h * 0.5));
    reel.alpha = Math.min(aIn, aOut);
    reel.pos += (target - reel.pos) * 0.085;
    bar.style.transform = `scaleX(${reel.pos / last})`;
    if (reel.alpha > 0.5) setFilm(Math.round(reel.pos));
    else active = -1;
  });
}

/* ------------------------------------------------------------------ */
/* Small living details: hero badge, Kashmir clock                     */
/* ------------------------------------------------------------------ */
function buildDetails() {
  // header steps aside while you travel down, returns the moment you look back up
  const header = $('.header');
  const solid = () => header.classList.toggle('is-solid', window.scrollY > 60 || lenis.scroll > 60);
  lenis.on('scroll', ({ direction, scroll }) => {
    solid();
    if (!direction) return;
    // never pull the header away from someone who is using it
    const busy = travelling || header.matches(':focus-within') || header.matches(':hover');
    const away = direction > 0 && scroll > 140 && !busy;
    header.classList.toggle('is-away', away);
    if (away) closeNav();
  });
  solid();

  // header navigation: dropdowns open on hover (CSS) and on click/tap/keyboard (here)
  const items = $$('.nav__item');
  const closeNav = (except) => items.forEach((it) => {
    if (it === except) return;
    it.classList.remove('is-open');
    $('.nav__btn', it).setAttribute('aria-expanded', 'false');
  });
  items.forEach((it) => {
    const btn = $('.nav__btn', it);
    btn.addEventListener('click', () => {
      const open = !it.classList.contains('is-open');
      closeNav(it);
      it.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
    // keyboard: arrows open the panel and roam its links, Escape returns to the button
    const links = $$('.nav__drop a', it);
    it.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { closeNav(); btn.focus(); return; }
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      e.preventDefault();
      it.classList.add('is-open');
      btn.setAttribute('aria-expanded', 'true');
      const i = links.indexOf(document.activeElement);
      const d = e.key === 'ArrowDown' ? 1 : -1;
      links[i < 0 ? (d > 0 ? 0 : links.length - 1) : (i + d + links.length) % links.length].focus();
    });
  });
  document.addEventListener('click', (e) => { if (!e.target.closest('.nav__item')) closeNav(); });
  // mark where we are
  $$('.nav a').forEach((a) => {
    if (new URL(a.href).pathname !== location.pathname) return;
    a.setAttribute('aria-current', 'page');
    a.closest('.nav__item')?.classList.add('is-current');
  });

  const badge = $('#badgeSvg');
  let rot = 0;
  if (badge) gsap.ticker.add(() => {
    if (reduced) return;
    rot += 0.18 + (lenis.velocity || 0) * 0.25;
    badge.style.transform = `rotate(${rot.toFixed(2)}deg)`;
  });

  const el = $('#kTime');
  const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const tick = () => { el.textContent = fmt.format(new Date()); };
  tick();
  setInterval(tick, 1000);
}

/* ------------------------------------------------------------------ */
/* Booking steps                                                       */
/* ------------------------------------------------------------------ */
function buildBooking() {
  const steps = $$('.step');
  const num = $('#stepNum');
  const n = steps.length;
  if (!n) return;
  let active = 0;
  ScrollTrigger.create({
    trigger: '.booking',
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (self) => {
      const i = Math.min(n - 1, Math.floor(self.progress * n));
      if (i === active) return;
      const dir = i > active ? 1 : -1;
      active = i;
      steps.forEach((s, j) => s.classList.toggle("is-active", j === i));
      gsap.fromTo(num, { yPercent: 60 * dir, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, ease: 'expo.out' });
      num.textContent = String(i + 1).padStart(2, '0');
      !reduced && gsap.fromTo(stage.fx, { kick: 0.6 }, { kick: 0, duration: 1.4, ease: 'expo.out' });
    },
  });
}

/* ------------------------------------------------------------------ */
/* Generic reveals                                                     */
/* ------------------------------------------------------------------ */
function buildReveals() {
  $$('[data-lines]').forEach((el) => {
    gsap.from($$('.ln > span', el), {
      yPercent: 115, rotate: 4, transformOrigin: '0% 100%', duration: 1.5, stagger: 0.12, ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 85%' },
    });
  });
  $$('[data-reveal]').forEach((el) => {
    gsap.from(el, { y: 50, opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
  });
  $$('main [data-count]').forEach((el) => {
    if (el.closest('.hero')) return;
    const end = +el.dataset.count;
    const dec = +(el.dataset.decimals || 0);
    const o = { v: 0 };
    gsap.to(o, {
      v: end, duration: 2.2, ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 85%' },
      onUpdate: () => { el.textContent = o.v.toFixed(dec); },
    });
  });
  // plan title
  gsap.from('.plan__title .ch', {
    yPercent: 115, rotate: 5, duration: 1.4, stagger: 0.025, ease: 'expo.out',
    scrollTrigger: { trigger: '.plan__title', start: 'top 80%' },
  });
  // why numbers parallax
  $$('.why__grid').forEach((grid) => $$('.why__n', grid).forEach((n, i) => gsap.from(n, { yPercent: 60 + i * 30, ease: 'none', scrollTrigger: { trigger: grid, start: 'top bottom', end: 'top 40%', scrub: true } })));
  // footer big type
  gsap.from('.footer__big > *', { yPercent: 60, opacity: 0, stagger: 0.12, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.footer', start: 'top 80%' } });
}

/* ------------------------------------------------------------------ */
/* Magnetic buttons                                                    */
/* ------------------------------------------------------------------ */
function buildMagnetic() {
  if (isTouch) return;

  $$('[data-magnetic]').forEach((el) => {
    const mx = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' });
    const my = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      mx((e.clientX - (r.left + r.width / 2)) * 0.32);
      my((e.clientY - (r.top + r.height / 2)) * 0.32);
    });
    el.addEventListener('pointerleave', () => {
      gsap.to(el, { x: 0, y: 0, duration: 1, ease: 'elastic.out(1, 0.4)', overwrite: true });
    });
  });
}

/* ------------------------------------------------------------------ */
/* Curtain cut: jump between scenes like a film edit                   */
/* ------------------------------------------------------------------ */
let travelling = false;
function travelTo(sel) {
  if (travelling) return;
  const el = sel === '#top' ? null : $(sel);
  if (sel !== '#top' && !el) return;
  travelling = true;
  const cut = el?.dataset.cut || 'slide';
  $('#curtainName').textContent = el ? el.dataset.section || 'Kashmir' : 'Prologue';
  const tl = gsap.timeline({ onComplete: () => { travelling = false; } });
  cutCover(tl, cut);
  tl.add(() => {
      // pinned scenes start at their first frame; flowing ones are nudged so their content sits in view
      const y = !el ? 0 : el.getBoundingClientRect().top + window.scrollY
        + (el.querySelector('.sticky') ? 0 : Math.min(vh() * 0.18, Math.max(0, (el.offsetHeight - vh()) / 2)));
      lenis.scrollTo(y, { immediate: true, force: true });
      ScrollTrigger.update();
      // keyboard and screen-reader users land where they asked to go
      const dest = el || $('main');
      if (!dest.hasAttribute('tabindex')) dest.setAttribute('tabindex', '-1');
      dest.focus({ preventScroll: true });
    }, '+=0.05');
  cutReveal(tl, cut);
}

/* ------------------------------------------------------------------ */
/* Menu & anchors                                                      */
/* ------------------------------------------------------------------ */
function buildMenu() {
  const body = document.body;
  const burger = $('#burger');
  const menu = $('#menu');
  const toggle = (open = !body.classList.contains('menu-open')) => {
    const was = body.classList.contains('menu-open');
    body.classList.toggle('menu-open', open);
    // while the menu is up, the page behind it leaves the tab order and the
    // accessibility tree; the header stays live so the burger can close it
    $$('main, footer, .wa-float, .progress').forEach((el) => { el.inert = open; });
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    burger.setAttribute('aria-expanded', String(open));
    if (open) setTimeout(() => $('.menu__list a').focus({ preventScroll: true }), 300);
    else if (was && menu.contains(document.activeElement)) burger.focus({ preventScroll: true });
    if (open) {
      lenis.stop();
      gsap.fromTo('.menu__list a', { yPercent: 110 }, { yPercent: 0, duration: 1.1, stagger: 0.06, ease: 'expo.out', delay: 0.25 });
      gsap.fromTo('.menu__side > *', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.06, ease: 'expo.out', delay: 0.5 });
    } else lenis.start();
  };
  $('#burger').addEventListener('click', () => toggle());
  window.addEventListener('keydown', (e) => {
    if (!body.classList.contains('menu-open')) return;
    if (e.key === 'Escape') return toggle(false);
    if (e.key !== 'Tab') return;
    // keep Tab inside the open menu (burger included, so it can be closed)
    const items = [burger, ...$$('a', menu)];
    const i = items.indexOf(document.activeElement);
    const next = e.shiftKey ? (i <= 0 ? items.length - 1 : i - 1) : (i + 1) % items.length;
    e.preventDefault();
    items[next].focus();
  });
  $$('[data-scrollto]').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    const wasOpen = body.classList.contains('menu-open');
    if (wasOpen) toggle(false);
    setTimeout(() => travelTo(a.dataset.scrollto), wasOpen ? 250 : 0);
  }));
}

/* ------------------------------------------------------------------ */
/* Planner → WhatsApp                                                  */
/* ------------------------------------------------------------------ */
function buildPlanner() {
  if (!$('#planner')) return;
  // month list instead of <input type="month">, which Firefox and older Safari render as free text
  const sel = $('#planMonth');
  const fmt = new Intl.DateTimeFormat('en-IN', { month: 'long', year: 'numeric' });
  const now = new Date();
  for (let i = 0; i < 18; i++) {
    const d = new Date(now.getFullYear(), now.getMonth() + i, 1);
    sel.add(new Option(fmt.format(d), fmt.format(d)));
  }
  const form = $('#planner');
  const note = $('#planNote');
  // a page can arrive with its own answers filled in: <section class="plan" data-type data-dest data-topic>
  const preset = form.closest('section').dataset;
  if (preset.type) form.elements.type.value = preset.type;
  if (preset.dest) form.elements.dest.value = preset.dest;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const f = new FormData(form);
    const val = (k, fb = 'not decided yet') => String(f.get(k) || '').trim() || fb;
    const msg = [
      `Hello Travel Que Holidays, I would like a quote${preset.topic ? ` for ${preset.topic}` : ''}.`,
      `Destination: ${val('dest')}`,
      `Trip type: ${val('type')}`,
      `Travel month: ${val('month', 'flexible')}`,
      `Travellers: ${val('pax')}`,
      `Travelling from: ${val('from')}`,
    ].join('\n');
    window.open(`https://wa.me/917889401739?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    note.textContent = 'WhatsApp is opening with your trip details. If nothing happened, call +91 788 940 1739.';
  });
}

/* ------------------------------------------------------------------ */
/* Boot                                                                */
/* ------------------------------------------------------------------ */
async function boot() {
  const counter = $('#loadCount');
  const bar = $('#loadBar');
  const shown = { v: 0 };
  let target = 0;
  const words = $$('.loader__word > span');
  gsap.fromTo(words, { yPercent: 110 }, { yPercent: 0, duration: 1.4, stagger: 0.12, ease: 'expo.out', delay: 0.2 });
  const tick = () => {
    shown.v += (target - shown.v) * 0.08;
    counter.textContent = Math.round(shown.v * 100);
    bar.style.transform = `scaleX(${shown.v})`;
  };
  gsap.ticker.add(tick);

  // arriving from another page of the site: the curtain is already down, skip the preloader
  const arriving = document.documentElement.classList.contains('is-arriving');
  const arriveCut = readCut()?.c || 'slide';
  try { sessionStorage.removeItem('tq-cut'); } catch {}
  if (arriving) shown.v = 0.9;
  // the full title sequence plays once; returning visitors get a short beat
  let seen = false;
  try { seen = !!localStorage.getItem('tq-seen'); localStorage.setItem('tq-seen', '1'); } catch {}
  const minTime = new Promise((r) => setTimeout(r, arriving ? 500 : seen ? 700 : 1800));
  await Promise.all([stage.load((p) => { target = p; }), document.fonts?.ready, minTime]);
  target = 1;
  await new Promise((r) => {
    const wait = () => (shown.v > 0.995 ? r() : requestAnimationFrame(wait));
    wait();
  });
  gsap.ticker.remove(tick);
  counter.textContent = '100';

  stage.syncPlayback();

  buildCardTimeline();
  buildVideoRouting();
  buildHud();
  buildHeroScroll();
  buildManifesto();
  buildDestinations();
  const sound = buildSound({ button: $('#soundBtn'), getFilm: () => stage.target, getNight: () => gsap.utils.clamp(0, 1, (day - 0.8) / 0.2) });
  // the route map lives only on the home page: load it only there
  if ($('.journey')) {
    const { buildJourney } = await import('./journey.js');
    buildJourney({ stage, lenis, reduced, onSpeed: sound.setCarSpeed });
  }
  if (import.meta.env.DEV) window.__sound = sound;
  buildReel();
  buildGallery({ stage, reduced, isTouch, lenis });
  buildDetails();
  buildPackages();
  buildJournal({ stage, reduced, isTouch, lenis });
  if ($('#voices')) buildReviews({ reduced, onChange: () => !reduced && gsap.fromTo(stage.fx, { kick: 0.35 }, { kick: 0, duration: 1.3, ease: 'expo.out' }) });
  buildBiglines();
  buildScramble();
  buildLetterbox();
  buildBooking();
  buildReveals();
  buildMagnetic();
  buildMenu();
  buildPlanner();
  buildFaq({ reduced });
  buildWall({ reduced });
  buildNext({ stage, reduced });
  buildNav({ travelTo, lenis });

  // late fonts or images can change the page height; keep every trigger measured against reality
  let lastH = document.body.scrollHeight;
  let refreshT;
  new ResizeObserver(() => {
    const h = document.body.scrollHeight;
    if (Math.abs(h - lastH) < 2) return;
    lastH = h;
    clearTimeout(refreshT);
    refreshT = setTimeout(() => ScrollTrigger.refresh(), 150);
  }).observe(document.body);

  // deep link from another page (/#gallery): start the film at that scene
  const deep = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
  if (deep && deep.closest('main') && deep.id !== 'top') {
    ScrollTrigger.refresh();
    lenis.scrollTo(deep.getBoundingClientRect().top + window.scrollY + (deep.querySelector('.sticky') ? 0 : vh() * 0.1), { immediate: true, force: true });
    ScrollTrigger.update();
  }

  const atTop = window.scrollY < 10;
  const out = gsap.timeline();
  if (arriving) {
    out.set('.loader', { display: 'none' });
    cutReveal(out, arriveCut);
    out.add(() => document.documentElement.classList.remove('is-arriving'));
  } else {
    out.to(words, { yPercent: -110, duration: 0.9, stagger: 0.08, ease: 'expo.in' })
      .to('.loader__top, .loader__bottom, .loader__bar', { opacity: 0, duration: 0.5 }, '<')
      .to('.loader', { clipPath: 'inset(0 0 100% 0)', duration: 1.2, ease: 'expo.inOut' }, '-=0.2')
      .set('.loader', { display: 'none' });
  }
  if (atTop) {
    gsap.set(card, { alpha: 1 });
    out.add(heroIntro(), '-=0.9');
  } else {
    cardLive = true;
    ScrollTrigger.refresh();
  }
  out.add(() => {
    document.body.classList.remove('is-loading');
    lenis.start();
    ScrollTrigger.refresh();
    $$('.hero [data-count]').forEach((el, i) => {
      const o = { v: 0 };
      gsap.to(o, { v: +el.dataset.count, duration: 2, delay: i * 0.15, ease: 'expo.out', onUpdate: () => { el.textContent = Math.round(o.v); } });
    });
  }, atTop ? '-=1.2' : '>');
}

// iOS: some browsers need a gesture to start video
window.addEventListener('pointerdown', () => stage.syncPlayback(), { once: true });
document.addEventListener('visibilitychange', () => { if (!document.hidden) stage.syncPlayback(); });

if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
window.scrollTo(0, 0);
boot().catch((err) => {
  // whatever happens, never leave the visitor behind the preloader
  console.error(err);
  $('.loader').style.display = 'none';
  $('.curtain').style.display = 'none';
  document.documentElement.classList.remove('is-arriving');
  document.body.classList.remove('is-loading');
  lenis.start();
});

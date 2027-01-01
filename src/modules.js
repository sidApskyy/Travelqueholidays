import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FILMS, REEL } from './films.js';

// Scenes that only exist on sub-pages, plus the cut between pages.
// Every builder is a no-op when its markup is absent.
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

/* FAQ: native <details>, eased open, one answer at a time */
export function buildFaq({ reduced = false } = {}) {
  const items = $$('.faq__item');
  const shut = (d) => {
    const body = $('.faq__a', d);
    gsap.to(body, {
      height: 0, opacity: 0, duration: reduced ? 0 : 0.45, ease: 'power2.inOut', overwrite: true,
      onComplete: () => { d.open = false; gsap.set(body, { clearProps: 'height,opacity' }); },
    });
    d.classList.remove('is-open');
  };
  items.forEach((d) => {
    $('summary', d).addEventListener('click', (e) => {
      e.preventDefault();
      if (d.classList.contains('is-open')) return shut(d);
      items.filter((o) => o !== d && o.classList.contains('is-open')).forEach(shut);
      d.open = true;
      d.classList.add('is-open');
      gsap.fromTo($('.faq__a', d), { height: 0, opacity: 0 }, { height: 'auto', opacity: 1, duration: reduced ? 0 : 0.8, ease: 'expo.out', overwrite: true });
    });
  });
}

/* Review wall: every Google review, searchable, revealed a page at a time */
export function buildWall({ reduced = false } = {}) {
  const grid = $('#wallGrid');
  if (!grid) return;
  const cards = $$('.rv', grid);
  const input = $('#wallQ');
  const count = $('#wallCount');
  const more = $('#wallMore');
  const PAGE = 24;
  let limit = PAGE;

  const apply = (animate = true) => {
    const q = input.value.trim().toLowerCase();
    const hits = q ? cards.filter((c) => c.dataset.t.includes(q)) : cards;
    const show = new Set(q ? hits : hits.slice(0, limit));
    const fresh = [];
    cards.forEach((c) => {
      const on = show.has(c);
      if (on && c.hidden) fresh.push(c);
      c.hidden = !on;
    });
    more.hidden = !!q || limit >= cards.length;
    count.textContent = q
      ? (hits.length ? `${hits.length} of ${cards.length} reviews mention “${input.value.trim()}”` : `No review mentions “${input.value.trim()}” — try another word`)
      : `Showing ${Math.min(limit, cards.length)} of ${cards.length} reviews`;
    if (animate && !reduced && fresh.length) {
      gsap.fromTo(fresh, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'expo.out', stagger: { each: 0.03, from: 'start' }, overwrite: true, clearProps: 'transform' });
    }
  };
  cards.forEach((c) => { c.hidden = true; });
  apply(false);
  if (!reduced) {
    gsap.set(cards.slice(0, PAGE), { y: 60, opacity: 0 });
    ScrollTrigger.batch(cards.slice(0, PAGE), {
      start: 'top 92%', once: true,
      onEnter: (b) => gsap.to(b, { y: 0, opacity: 1, duration: 1.1, ease: 'expo.out', stagger: 0.06, clearProps: 'transform' }),
    });
  }
  let t;
  input.addEventListener('input', () => { clearTimeout(t); t = setTimeout(apply, 120); });
  more.addEventListener('click', () => { limit += PAGE; apply(); });
}

/* Next chapter: the last scene of a page hands over to the next page */
export function buildNext({ stage, reduced = false } = {}) {
  const sec = $('.next');
  if (!sec) return;
  const chars = $$('.next__title .ch', sec);
  gsap.set(chars, { yPercent: 115 });
  gsap.set($$('.next__sub, .next__go', sec), { opacity: 0, y: 30 });
  ScrollTrigger.create({
    trigger: sec, start: 'top 55%',
    onEnter: () => {
      gsap.to(chars, { yPercent: 0, rotate: 0, duration: 1.4, stagger: 0.03, ease: 'expo.out' });
      gsap.to($$('.next__sub, .next__go', sec), { opacity: 1, y: 0, duration: 1.2, stagger: 0.1, delay: 0.4, ease: 'expo.out' });
    },
    onLeaveBack: () => {
      gsap.to(chars, { yPercent: 115, duration: 0.5, ease: 'power2.in', overwrite: true });
      gsap.to($$('.next__sub, .next__go', sec), { opacity: 0, y: 30, duration: 0.4, overwrite: true });
    },
  });
  gsap.fromTo($('.next__title', sec), { scale: 0.86 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'center center', scrub: true } });
  const link = $('.next__link', sec);
  link.addEventListener('pointerenter', () => !reduced && gsap.fromTo(stage.fx, { kick: 0.5 }, { kick: 0, duration: 1.4, ease: 'expo.out' }));
}

/* Page-to-page: every internal link is a film cut. The curtain rises with the
   destination's name, we navigate under it, and the next page lifts it again. */
const NAMES = {
  '/': 'Kashmir',
  '/kashmir-srinagar/': 'Srinagar',
  '/kashmir-gulmarg/': 'Gulmarg',
  '/kashmir-pahalgam/': 'Pahalgam',
  '/kashmir-sonamarg/': 'Sonamarg',
  '/kashmir-classic-5-nights-6-days/': 'Kashmir Classic',
  '/kashmir-honeymoon/': 'Honeymoon',
  '/family-holidays/': 'Family holidays',
  '/group-holidays/': 'Group tours',
  '/reviews/': 'Reviews',
  '/gallery/': 'Gallery',
  '/about-us/': 'Our story',
  '/contact/': 'Contact',
  '/privacy/': 'Privacy',
  '/kashmir-tour-packages/': 'Tour packages',
  '/best-time-to-visit-kashmir/': 'The seasons',
  '/kashmir-travel-guide/': 'Travel guide',
};

/* Each destination gets its own curtain cut — cover and reveal are a pair.
   `motion` is the panel move; `cls` adds flavour (snow, gold sweep, route line). */
export const CUTS = {
  '/kashmir-srinagar/': 'wipe',      // water: the picture slides in from the left
  '/kashmir-gulmarg/': 'snow',       // whiteout with falling flakes
  '/kashmir-pahalgam/': 'iris',      // the valley opens like an eye
  '/kashmir-sonamarg/': 'gold',      // warm light sweep
  '/kashmir-classic-5-nights-6-days/': 'route', // a gold route line draws across
  '/kashmir-honeymoon/': 'postcard', // a card swings in
  '/family-holidays/': 'fold',       // an album page folds down
  '/group-holidays/': 'swing',       // doors swing open
  '/gallery/': 'develop',            // the film develops from a slit
  '/reviews/': 'type',               // the name is typed out
  '/about-us/': 'ink',               // ink spreads from the centre
  '/contact/': 'fade',               // a quiet dip
  '/privacy/': 'slide',
};

const INSET0 = 'inset(0% 0% 0% 0%)';
const CUT_MOTION = {
  slide:   { hide: { yPercent: 100 }, full: { yPercent: 0 }, out: { yPercent: -100, duration: 1.0, ease: 'expo.inOut' } },
  wipe:    { hide: { clipPath: 'inset(0% 100% 0% 0%)' }, full: { clipPath: INSET0 }, out: { clipPath: 'inset(0% 0% 0% 100%)', duration: 0.95, ease: 'expo.inOut' } },
  iris:    { hide: { clipPath: 'circle(0% at 50% 50%)' }, full: { clipPath: 'circle(141% at 50% 50%)' }, out: { clipPath: 'circle(0% at 50% 50%)', duration: 0.95, ease: 'expo.inOut' } },
  develop: { hide: { clipPath: 'inset(49.6% 0% 49.6% 0%)' }, full: { clipPath: INSET0 }, out: { clipPath: 'inset(49.6% 0% 49.6% 0%)', duration: 0.9, ease: 'expo.inOut' } },
  fold:    { hide: { rotateX: -96, transformOrigin: '50% 0%', transformPerspective: 900 }, full: { rotateX: 0 }, out: { rotateX: 96, transformOrigin: '50% 100%', transformPerspective: 900, duration: 0.95, ease: 'expo.inOut' } },
  swing:   { hide: { rotateY: -96, transformOrigin: '0% 50%', transformPerspective: 900 }, full: { rotateY: 0 }, out: { rotateY: 96, transformOrigin: '100% 50%', transformPerspective: 900, duration: 0.95, ease: 'expo.inOut' } },
  ink:     { hide: { scale: 0.55, opacity: 0 }, full: { scale: 1, opacity: 1 }, out: { scale: 1.16, opacity: 0, duration: 0.95, ease: 'expo.in' } },
  fade:    { hide: { opacity: 0 }, full: { opacity: 1 }, out: { opacity: 0, duration: 0.85, ease: 'power2.inOut' } },
};
const CUT_ALIAS = { snow: 'slide', gold: 'slide', route: 'wipe', type: 'slide', postcard: 'swing' };
const CUT_CLS = { snow: 'cut-snow', gold: 'cut-gold', route: 'cut-route' };
const motionOf = (cut) => CUT_MOTION[CUT_ALIAS[cut] || cut] || CUT_MOTION.slide;

function curtainCls(cut) {
  const c = $('.curtain');
  if (!c) return;
  c.classList.remove('cut-snow', 'cut-gold', 'cut-route');
  if (CUT_CLS[cut]) c.classList.add(CUT_CLS[cut]);
}

/* name scramble for the 'type' cut */
function scrambleName(tl) {
  const el = $('#curtainName');
  if (!el) return;
  const final = el.textContent;
  const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const o = { p: 0 };
  tl.to(o, {
    p: 1, duration: 0.7, ease: 'power2.out',
    onUpdate: () => {
      const n = Math.floor(o.p * final.length);
      el.textContent = [...final].map((c, i) => (i < n || c === ' ' ? c : GLYPHS[(Math.random() * 26) | 0])).join('');
    },
    onComplete: () => { el.textContent = final; },
  }, '-=0.55');
}

/* Cover the screen with the destination's cut. Caller sets #curtainName first. */
export function cutCover(tl, cut = 'slide') {
  const m = motionOf(cut);
  curtainCls(cut);
  tl.set('.curtain', { clearProps: 'all' })
    .set('.curtain', { display: 'flex', ...m.hide })
    .set('#curtainName', { yPercent: 110 })
    .set('.curtain small', { opacity: 0 })
    .to('.curtain', { ...m.full, duration: cut === 'fade' ? 0.7 : 0.85, ease: 'expo.inOut' });
  if (cut === 'type') scrambleName(tl); else tl.to('#curtainName', { yPercent: 0, duration: 0.7, ease: 'expo.out' }, '-=0.3');
  tl.to('.curtain small', { opacity: 1, duration: 0.4 }, '<');
  if (cut === 'gold') tl.fromTo('.curtain', { backgroundPosition: '0% 0%' }, { backgroundPosition: '100% 0%', duration: 1.4, ease: 'power2.inOut' }, 0);
  if (cut === 'route') tl.fromTo('.curtain::after', { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: 'power2.inOut' }, 0.15);
  return tl;
}

/* Lift the curtain to reveal the page underneath (same cut, reversed). */
export function cutReveal(tl, cut = 'slide') {
  const m = motionOf(cut);
  curtainCls(cut);
  tl.set('.curtain', m.full)
    .to('#curtainName', { yPercent: -120, duration: 0.45, ease: 'expo.in' }, 0)
    .to('.curtain small', { opacity: 0, duration: 0.3 }, 0)
    .to('.curtain', { ...m.out, duration: m.out.duration || 1.0, ease: m.out.ease || 'expo.inOut' }, 0.08)
    .set('.curtain', { display: 'none' });
  if (cut === 'route') tl.set('.curtain::after', { scaleX: 0, transformOrigin: '100% 50%' }, 0);
  return tl;
}

/* Read the stored cut (JSON {n, c}; plain string = old format → slide). */
export function readCut() {
  try {
    const raw = sessionStorage.getItem('tq-cut');
    if (!raw) return null;
    const p = JSON.parse(raw);
    return typeof p === 'string' ? { n: p, c: 'slide' } : { n: p.n || 'Kashmir', c: CUTS[location.pathname] || p.c || 'slide' };
  } catch { return null; }
}

/* Gallery: contact sheet of the sixteen films — hover previews on fine
   pointers, click opens a lightbox player with prev/next and keyboard. */
export function buildGallery({ stage, reduced = false, isTouch = false, lenis } = {}) {
  const grid = $('#sheetGrid');
  if (!grid) return;
  const tiles = $$('.ft', grid);
  const fine = !isTouch && matchMedia('(hover: hover)').matches;
  const films = REEL.map((f) => [...FILMS[f], f]);
  let open = -1;
  let lastFocus = null;

  // hover preview: each tile lazily loads its own film (posters stay underneath)
  tiles.forEach((t, i) => {
    const v = $('video', t);
    if (!fine || reduced) return;
    let armed = false;
    t.addEventListener('pointerenter', () => {
      if (!armed) { armed = true; v.src = `/videos/v${films[i][2] + 1}.mp4`; }
      v.play().then(() => t.classList.add('is-on')).catch(() => {});
    });
    t.addEventListener('pointerleave', () => { v.pause(); t.classList.remove('is-on'); });
  });

  // lightbox
  const lb = document.createElement('div');
  lb.className = 'lb';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.setAttribute('aria-label', 'Film player');
  lb.hidden = true;
  lb.innerHTML = `
    <div class="lb__box">
      <button class="lb__close" type="button" aria-label="Close film">Close</button>
      <button class="lb__nav lb__prev" type="button" aria-label="Previous film">‹</button>
      <button class="lb__nav lb__next" type="button" aria-label="Next film">›</button>
      <div class="lb__screen">
        <img class="lb__poster" alt="" />
        <video playsinline controls preload="metadata"></video>
      </div>
      <div class="lb__cap"><b class="lb__num"></b><i class="lb__title"></i><small class="lb__place"></small></div>
    </div>`;
  document.body.appendChild(lb);
  const v = $('video', lb);
  const poster = $('.lb__poster', lb);
  const num = $('.lb__num', lb);
  const title = $('.lb__title', lb);
  const place = $('.lb__place', lb);
  const closeBtn = $('.lb__close', lb);

  const show = (i) => {
    open = (i + films.length) % films.length;
    const [t, p, f] = films[open];
    num.textContent = `${String(open + 1).padStart(2, '0')} / ${films.length}`;
    title.textContent = t;
    place.textContent = p;
    v.src = `/videos/v${f + 1}.mp4`;
    poster.src = `/posters/v${f + 1}.jpg`;
    poster.hidden = false;
    v.play().then(() => { poster.hidden = true; }).catch(() => {});
    tiles.forEach((el, j) => el.classList.toggle('is-here', j === open));
  };
  const openLb = (i) => {
    lastFocus = document.activeElement;
    lb.hidden = false;
    document.body.classList.add('lb-open');
    lenis?.stop();
    show(i);
    gsap.fromTo(lb, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: 'power2.out' });
    gsap.fromTo('.lb__box', { y: 26, scale: 0.97 }, { y: 0, scale: 1, duration: 0.8, ease: 'expo.out' });
    closeBtn.focus();
  };
  const closeLb = () => {
    if (lb.hidden) return;
    gsap.to(lb, {
      opacity: 0, duration: 0.35, ease: 'power2.in',
      onComplete: () => {
        lb.hidden = true;
        v.pause();
        v.removeAttribute('src');
        v.load();
        document.body.classList.remove('lb-open');
        lenis?.start();
        gsap.set(lb, { clearProps: 'opacity' });
        gsap.set('.lb__box', { clearProps: 'transform' });
        lastFocus?.focus?.();
      },
    });
  };
  const step = (d) => { v.pause(); show(open + d); };

  tiles.forEach((t, i) => t.addEventListener('click', () => openLb(i)));
  closeBtn.addEventListener('click', closeLb);
  $('.lb__prev', lb).addEventListener('click', () => step(-1));
  $('.lb__next', lb).addEventListener('click', () => step(1));
  lb.addEventListener('click', (e) => { if (e.target === lb || e.target.classList.contains('lb__screen')) closeLb(); });
  document.addEventListener('keydown', (e) => {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLb();
    else if (e.key === 'ArrowLeft') step(-1);
    else if (e.key === 'ArrowRight') step(1);
  });
}
export function buildNav({ travelTo, lenis }) {
  let leaving = false;
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target === '_blank' || a.hasAttribute('download') || a.hasAttribute('data-scrollto')) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin) return;
    if (url.pathname === location.pathname) {
      // same page: a hash is a scene change, a bare link is "back to the top"
      e.preventDefault();
      document.body.classList.remove('menu-open');
      lenis.start();
      return travelTo(url.hash && document.getElementById(url.hash.slice(1)) ? url.hash : '#top');
    }
    e.preventDefault();
    if (leaving) return;
    leaving = true;
    const name = a.dataset.name || NAMES[url.pathname] || 'Kashmir';
    const cut = CUTS[url.pathname] || 'slide';
    try { sessionStorage.setItem('tq-cut', JSON.stringify({ n: name, c: cut })); } catch {}
    lenis.stop();
    $('#curtainName').textContent = name;
    cutCover(gsap.timeline(), cut)
      .add(() => { location.href = url.href; }, '+=0.05');
  });
  // back/forward cache restores the page exactly as we left it: under the curtain
  window.addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    leaving = false;
    try { sessionStorage.removeItem('tq-cut'); } catch {}
    gsap.set('.curtain', { display: 'none' });
    document.body.classList.remove('menu-open');
    lenis.start();
  });
}

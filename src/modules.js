import gsap from 'gsap';

// The cut between pages: the home page raises a curtain before it navigates.
// (Sub-page scenes moved to src/page.js in Phase 7.)
const $ = (s, c = document) => c.querySelector(s);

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
  '/kashmir-in-winter/': 'Winter',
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

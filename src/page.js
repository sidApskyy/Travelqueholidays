// Runtime for every page except the home page (ROADMAP Phase 7).
// Deliberately small: no three.js, no gsap, no smooth-scroll library. Content is plain HTML
// that works without this file; this only adds the header, menu, planner and a few calm touches.
import './style.css';
import './page.css';
import { LITE, vsrc, armNavThumbs } from './media.js';

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');

/* header: steps aside on the way down, returns on the way up */
function header() {
  const el = $('.header');
  armNavThumbs();
  const items = $$('.nav__item');
  const closeNav = (except) => items.forEach((it) => {
    if (it === except) return;
    it.classList.remove('is-open');
    $('.nav__btn', it).setAttribute('aria-expanded', 'false');
  });
  let last = window.scrollY;
  const bar = $('#readBar');
  const onScroll = () => {
    const y = window.scrollY;
    el.classList.toggle('is-solid', y > 40);
    const busy = !!el.querySelector(':focus-visible') || el.matches(':hover') || document.body.classList.contains('menu-open');
    if (Math.abs(y - last) > 6) {
      const away = y > last && y > 160 && !busy;
      el.classList.toggle('is-away', away);
      if (away) closeNav();
      last = y;
    }
    if (bar) bar.style.transform = `scaleX(${Math.min(1, y / Math.max(1, document.documentElement.scrollHeight - innerHeight)).toFixed(4)})`;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  items.forEach((it) => {
    const btn = $('.nav__btn', it);
    const links = $$('.nav__drop a', it);
    btn.addEventListener('click', () => {
      const open = !it.classList.contains('is-open');
      closeNav(it);
      it.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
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
  $$('.nav a, .menu a').forEach((a) => {
    if (new URL(a.href).pathname !== location.pathname || a.hash) return;
    a.setAttribute('aria-current', 'page');
    a.closest('.nav__item')?.classList.add('is-current');
  });
}

/* burger menu (tablets and phones) */
function menu() {
  const body = document.body;
  const burger = $('#burger');
  const panel = $('#menu');
  if (!burger || !panel) return;
  const toggle = (open = !body.classList.contains('menu-open')) => {
    const was = body.classList.contains('menu-open');
    body.classList.toggle('menu-open', open);
    $$('main, footer, .wa-float').forEach((el) => { el.inert = open; });
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    burger.setAttribute('aria-expanded', String(open));
    if (open) setTimeout(() => $('.menu__list a', panel)?.focus({ preventScroll: true }), 300);
    else if (was && panel.contains(document.activeElement)) burger.focus({ preventScroll: true });
  };
  burger.addEventListener('click', () => toggle());
  addEventListener('keydown', (e) => {
    if (!body.classList.contains('menu-open')) return;
    if (e.key === 'Escape') return toggle(false);
    if (e.key !== 'Tab') return;
    const items = [burger, ...$$('a', panel)];
    const i = items.indexOf(document.activeElement);
    e.preventDefault();
    items[e.shiftKey ? (i <= 0 ? items.length - 1 : i - 1) : (i + 1) % items.length].focus();
  });
  // in-page links (Plan your trip, Back to top, table of contents)
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"], a[data-scrollto]');
    if (!a) return;
    const sel = a.dataset.scrollto || a.getAttribute('href');
    const dest = sel === '#top' ? document.body : $(sel);
    if (!dest) return;
    e.preventDefault();
    toggle(false);
    dest.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    if (sel !== '#top') history.replaceState(null, '', sel);
    if (!dest.hasAttribute('tabindex')) dest.setAttribute('tabindex', '-1');
    dest.focus({ preventScroll: true });
  });
}

/* planner -> WhatsApp (same message format as the home page) */
function planner() {
  const form = $('#planner');
  if (!form) return;
  const sel = $('#planMonth');
  const fmt = new Intl.DateTimeFormat('en-IN', { month: 'long', year: 'numeric' });
  const now = new Date();
  for (let i = 0; i < 18; i++) {
    const d = new Date(now.getFullYear(), now.getMonth() + i, 1);
    sel.add(new Option(fmt.format(d), fmt.format(d)));
  }
  const note = $('#planNote');
  const preset = form.closest('section').dataset;
  if (preset.type) form.elements.type.value = preset.type;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const f = new FormData(form);
    const val = (k, fb = 'not decided yet') => String(f.get(k) || '').trim() || fb;
    const msg = [
      `Hello Travel Que Holidays, I would like a quote${preset.topic ? ` for ${preset.topic}` : ''}.`,
      ...(val('name', '') ? [`Name: ${val('name', '')}`] : []),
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

/* the only motion on these pages: sections rise once, films play while in view */
function calm() {
  const rise = $$('[data-rise]');
  if (reduced || !('IntersectionObserver' in window)) rise.forEach((el) => el.classList.add('is-in'));
  else {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in');
      io.unobserve(e.target);
    }), { rootMargin: '0px 0px -8% 0px' });
    rise.forEach((el) => io.observe(el));
  }

  const films = $$('.film video[data-src]');
  const saveData = navigator.connection?.saveData;
  if (!reduced && !saveData && 'IntersectionObserver' in window) {
    const vio = new IntersectionObserver((es) => es.forEach((e) => {
      const v = e.target;
      if (e.isIntersecting) {
        if (!v.src) v.src = LITE ? v.dataset.src.replace('/videos/', '/videos/m/') : v.dataset.src;
        v.play().then(() => v.classList.add('is-on')).catch(() => {});
      } else v.pause();
    }), { rootMargin: '200px 0px', threshold: 0.15 });
    films.forEach((v) => vio.observe(v));
  }

  // table of contents follows the section in view
  const links = $$('.toc a[href^="#"]');
  if (links.length && 'IntersectionObserver' in window) {
    const map = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
    const spy = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => a.classList.remove('is-here'));
      map.get(e.target.id)?.classList.add('is-here');
    }), { rootMargin: '-20% 0px -70% 0px' });
    map.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });
  }

  // one FAQ answer open at a time
  const faqs = $$('.faq__item');
  faqs.forEach((d) => d.addEventListener('toggle', () => { if (d.open) faqs.forEach((o) => { if (o !== d) o.open = false; }); }));

  const clock = $('#kTime');
  if (clock) {
    const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const tick = () => { clock.textContent = fmt.format(new Date()); };
    tick();
    setInterval(tick, 1000);
  }

  // tour pages on phones: a slim quote bar after the hero, out of the way over the planner
  const qbar = $('.qbar');
  if (qbar) {
    const hero = $('.dh'), plan = $('#plan');
    const place = () => {
      const past = hero.getBoundingClientRect().bottom < 0;
      const atPlan = plan.getBoundingClientRect().top < innerHeight;
      qbar.classList.toggle('is-on', past && !atPlan);
    };
    addEventListener('scroll', place, { passive: true });
    place();
  }

  // wide tables on phones: fade the right edge while there is more to swipe to
  $$('.tbl').forEach((t) => {
    const mark = () => {
      t.classList.toggle('is-scroll', t.scrollWidth > t.clientWidth + 2);
      t.classList.toggle('is-end', t.scrollLeft + t.clientWidth >= t.scrollWidth - 4);
    };
    t.addEventListener('scroll', mark, { passive: true });
    addEventListener('resize', mark);
    mark();
  });

  // WhatsApp button: appears after the first screen, steps aside over the planner and footer
  const fab = $('.wa-float');
  if (fab) {
    const ends = [$('#plan'), $('.footer')].filter(Boolean);
    const place = () => {
      const over = ends.some((el) => { const r = el.getBoundingClientRect(); return r.top < innerHeight * 0.9 && r.bottom > 0; });
      fab.classList.toggle('is-visible', scrollY > innerHeight * 0.5);
      fab.classList.toggle('is-hidden', over);
    };
    addEventListener('scroll', place, { passive: true });
    place();
  }
}

/* reviews page: search + show more */
function wall() {
  const grid = $('#wallGrid');
  if (!grid) return;
  const cards = $$('.rv', grid);
  const input = $('#wallQ');
  const count = $('#wallCount');
  const more = $('#wallMore');
  const PAGE = 24;
  let limit = PAGE;
  const apply = () => {
    const raw = input.value.trim();
    const q = raw.toLowerCase();
    const hits = q ? cards.filter((c) => c.dataset.t.includes(q)) : cards;
    const show = new Set(q ? hits : hits.slice(0, limit));
    cards.forEach((c) => { c.hidden = !show.has(c); });
    more.hidden = !!q || limit >= cards.length;
    count.textContent = q
      ? (hits.length ? `${hits.length} of ${cards.length} reviews mention “${raw}”` : `No review mentions “${raw}” — try another word`)
      : `Showing ${Math.min(limit, cards.length)} of ${cards.length} reviews`;
  };
  apply();
  let t;
  input.addEventListener('input', () => { clearTimeout(t); t = setTimeout(apply, 120); });
  more.addEventListener('click', () => { limit += PAGE; apply(); });
}

/* gallery page: hover previews + a lightbox player */
function gallery() {
  const grid = $('#sheetGrid');
  if (!grid) return;
  const tiles = $$('.ft', grid);
  const films = tiles.map((t) => ({ f: +t.dataset.f + 1, title: t.dataset.t, place: t.dataset.p }));
  const fine = matchMedia('(hover: hover)').matches;
  tiles.forEach((t, i) => {
    const v = $('video', t);
    if (!fine || reduced) return;
    t.addEventListener('pointerenter', () => {
      if (!v.src) v.src = vsrc(films[i].f);
      v.play().then(() => t.classList.add('is-on')).catch(() => {});
    });
    t.addEventListener('pointerleave', () => { v.pause(); t.classList.remove('is-on'); });
  });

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
      <div class="lb__screen"><img class="lb__poster" alt="" /><video playsinline controls preload="metadata"></video></div>
      <div class="lb__cap"><b class="lb__num"></b><i class="lb__title"></i><small class="lb__place"></small></div>
    </div>`;
  document.body.appendChild(lb);
  const v = $('video', lb);
  const poster = $('.lb__poster', lb);
  let open = -1;
  let lastFocus = null;
  const show = (i) => {
    open = (i + films.length) % films.length;
    const f = films[open];
    $('.lb__num', lb).textContent = `${String(open + 1).padStart(2, '0')} / ${films.length}`;
    $('.lb__title', lb).textContent = f.title;
    $('.lb__place', lb).textContent = f.place;
    v.src = vsrc(f.f);
    poster.src = `/posters/v${f.f}.jpg`;
    poster.hidden = false;
    v.play().then(() => { poster.hidden = true; }).catch(() => {});
    tiles.forEach((el, j) => el.classList.toggle('is-here', j === open));
  };
  const close = () => {
    if (lb.hidden) return;
    lb.hidden = true;
    v.pause();
    v.removeAttribute('src');
    v.load();
    document.body.classList.remove('lb-open');
    lastFocus?.focus?.();
  };
  tiles.forEach((t, i) => t.addEventListener('click', () => {
    lastFocus = document.activeElement;
    lb.hidden = false;
    document.body.classList.add('lb-open');
    show(i);
    $('.lb__close', lb).focus();
  }));
  $('.lb__close', lb).addEventListener('click', close);
  $('.lb__prev', lb).addEventListener('click', () => show(open - 1));
  $('.lb__next', lb).addEventListener('click', () => show(open + 1));
  lb.addEventListener('click', (e) => { if (e.target === lb || e.target.classList.contains('lb__screen')) close(); });
  document.addEventListener('keydown', (e) => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(open - 1);
    else if (e.key === 'ArrowRight') show(open + 1);
  });
}

header();
menu();
planner();
calm();
wall();
gallery();

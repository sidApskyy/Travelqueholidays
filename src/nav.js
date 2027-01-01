// Header navigation shared by the home page (main.js) and every other page (page.js).
// - Exactly one dropdown is open at a time: hovering, focusing or clicking a menu closes the others.
// - Hover intent: a short pause before the first panel opens, instant switching between panels.
// - The header comes back when the pointer reaches the top edge of the window, so the menus can be
//   used from the middle of a long page without scrolling up first.
import { armNavThumbs } from './media.js';

const OPEN_DELAY = 120;
const CLOSE_DELAY = 260;

export function initHeaderNav({ header = document.querySelector('.header'), onReveal } = {}) {
  const nav = header?.querySelector('.nav');
  const items = nav ? [...nav.querySelectorAll('.nav__item')] : [];
  let current = null;
  let openTimer = 0;
  let closeTimer = 0;
  if (nav) nav.classList.add('js-nav');
  armNavThumbs();

  const set = (item) => {
    clearTimeout(openTimer);
    clearTimeout(closeTimer);
    if (item === current) return;
    items.forEach((it) => {
      const on = it === item;
      it.classList.toggle('is-open', on);
      it.querySelector('.nav__btn').setAttribute('aria-expanded', String(on));
    });
    current = item;
  };
  const closeAll = () => set(null);

  items.forEach((it) => {
    const btn = it.querySelector('.nav__btn');
    const links = [...it.querySelectorAll('.nav__drop a')];
    it.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'touch') return;
      clearTimeout(closeTimer);
      clearTimeout(openTimer);
      // another panel is already up: switch at once; otherwise wait a beat (hover intent)
      if (current) set(it);
      else openTimer = setTimeout(() => set(it), OPEN_DELAY);
    });
    it.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'touch') return;
      clearTimeout(openTimer);
      closeTimer = setTimeout(() => { if (current === it) closeAll(); }, CLOSE_DELAY);
    });
    btn.addEventListener('click', () => set(current === it ? null : it));
    it.addEventListener('focusin', () => { if (current && current !== it) set(it); });
    it.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { closeAll(); btn.focus(); return; }
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      e.preventDefault();
      set(it);
      const i = links.indexOf(document.activeElement);
      const d = e.key === 'ArrowDown' ? 1 : -1;
      links[i < 0 ? (d > 0 ? 0 : links.length - 1) : (i + d + links.length) % links.length].focus();
    });
  });
  // leaving a panel by keyboard closes it
  nav?.addEventListener('focusout', (e) => { if (!nav.contains(e.relatedTarget)) closeAll(); });
  document.addEventListener('click', (e) => { if (!e.target.closest('.nav__item')) closeAll(); });

  // mark where we are
  document.querySelectorAll('.nav a').forEach((a) => {
    const u = new URL(a.href, location.href);
    if (u.pathname !== location.pathname || u.hash) return;
    a.setAttribute('aria-current', 'page');
    a.closest('.nav__item')?.classList.add('is-current');
  });

  // pointer at the top edge brings the header back (mouse and trackpad only)
  if (header && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.addEventListener('mousemove', (e) => {
      if (e.clientY > 72 || !header.classList.contains('is-away') || document.body.classList.contains('menu-open')) return;
      header.classList.remove('is-away');
      onReveal?.();
    }, { passive: true });
  }

  return {
    closeAll,
    // true while the visitor is using the header, so scroll logic must not hide it
    busy: () => header.matches(':hover') || !!header.querySelector(':focus-visible'),
  };
}

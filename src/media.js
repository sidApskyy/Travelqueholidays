// Which film file to load. Phones, data-saver and slow connections get the light 480px
// encodes in /videos/m/ (about a third of the size); everything else the 720px originals.
const c = typeof navigator !== 'undefined' ? navigator.connection : null;
export const LITE = typeof window !== 'undefined' && (
  !!c?.saveData || /(^|-)2g|3g/.test(c?.effectiveType || '') || Math.min(screen.width, screen.height) < 600
);
// n is the 1-based file number (v1.mp4 … v24.mp4)
export const vsrc = (n) => `/videos/${LITE ? 'm/' : ''}v${n}.mp4`;

// header dropdown thumbnails load the first time someone reaches for the navigation,
// not on every page view (they are ~0.8 MB together and phones never show them)
export function armNavThumbs() {
  const nav = document.querySelector('.nav');
  if (!nav) return;
  const arm = () => {
    nav.querySelectorAll('img[data-src]').forEach((img) => { img.src = img.dataset.src; img.removeAttribute('data-src'); });
    ['pointerenter', 'focusin', 'touchstart'].forEach((t) => nav.removeEventListener(t, arm));
  };
  ['pointerenter', 'focusin', 'touchstart'].forEach((t) => nav.addEventListener(t, arm, { passive: true }));
}

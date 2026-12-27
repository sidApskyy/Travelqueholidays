import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

// Reviews: one voice at a time, word-masked, with an autoplay playlist.
export function buildReviews({ reduced = false, onChange } = {}) {
  const sec = $('.reviews');
  const box = $('#voices');
  const stage = $('#voicesStage');
  const figs = $$('.voice', stage);
  const list = $('#voicesList');
  const num = $('#voiceNum');
  const pauseBtn = $('#voicePause');
  const mark = $('.voices__mark');
  const DURATION = 7;
  const n = figs.length;

  // split each quote into masked words, keeping the gold <em> highlights intact
  const wrapWords = (node) => {
    [...node.childNodes].forEach((c) => {
      if (c.nodeType !== 3) return wrapWords(c);
      const frag = document.createDocumentFragment();
      c.textContent.split(/(\s+)/).forEach((t) => {
        if (!t) return;
        if (/^\s+$/.test(t)) return frag.append(t);
        const w = document.createElement('span');
        w.className = 'vw';
        w.setAttribute('aria-hidden', 'true');
        const inner = document.createElement('span');
        inner.textContent = t;
        w.append(inner);
        frag.append(w);
      });
      c.replaceWith(frag);
    });
  };
  figs.forEach((f) => {
    const p = $('blockquote p', f);
    const sr = document.createElement('span');
    sr.className = 'sr-only';
    sr.textContent = p.textContent;
    wrapWords(p);
    p.prepend(sr);
  });

  // playlist built from the reviews themselves
  const items = figs.map((f, i) => {
    const name = $('b', f).textContent;
    const li = document.createElement('li');
    li.innerHTML = `<button type="button" class="vl" aria-label="Review ${i + 1} of ${n}, ${name}"><i class="vl__p"></i><span class="vl__i" aria-hidden="true">${$('.voice__av', f).textContent}</span><span class="vl__t" aria-hidden="true"><b>${name}</b><small>${$('small', f).textContent}</small></span></button>`;
    list.appendChild(li);
    const btn = li.firstChild;
    btn.addEventListener('click', () => { userActed(); go(i); });
    return btn;
  });

  let active = -1;
  let prog = null;
  let inView = false;
  let hovering = false;
  let userPaused = reduced;
  let started = false;

  const setPaused = (p) => {
    userPaused = p;
    pauseBtn.classList.toggle('is-paused', p);
    pauseBtn.setAttribute('aria-label', p ? 'Play reviews' : 'Pause reviews');
    sync();
  };
  const words = (f) => $$('.vw > span', f);
  const parts = (f) => [$('.voice__av', f), $('.voice__who', f)];

  const go = (target, dir = target > active ? 1 : -1) => {
    const i = (target + n) % n;
    if (i === active) return;
    const prev = figs[active];
    const next = figs[i];
    active = i;
    items.forEach((b, j) => {
      b.classList.toggle('is-active', j === i);
      b.classList.toggle('is-done', j < i);
      if (j === i) b.setAttribute('aria-current', 'true');
      else b.removeAttribute('aria-current');
      gsap.set($('.vl__p', b), { scaleX: j < i ? 1 : 0 });
    });
    // keep the active chip in view on phones without moving the page
    const li = items[i].parentElement;
    if (list.scrollWidth > list.clientWidth) {
      list.scrollTo({ left: li.offsetLeft - list.clientWidth / 2 + li.offsetWidth / 2, behavior: reduced ? 'auto' : 'smooth' });
    }

    gsap.timeline()
      .to(num, { yPercent: -100 * dir, duration: 0.3, ease: 'power2.in', overwrite: true })
      .add(() => { num.textContent = String(i + 1).padStart(2, '0'); })
      .fromTo(num, { yPercent: 100 * dir }, { yPercent: 0, duration: 0.7, ease: 'expo.out' });

    figs.forEach((f) => f.classList.toggle('is-active', f === next));
    if (reduced) {
      if (prev) gsap.set(prev, { autoAlpha: 0 });
      gsap.fromTo(next, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 });
    } else {
      if (prev) {
        gsap.to(words(prev), { yPercent: -110 * dir, duration: 0.5, stagger: 0.006, ease: 'power3.in', overwrite: true });
        gsap.to(parts(prev), { opacity: 0, y: -12, duration: 0.4, ease: 'power2.in', overwrite: true, onComplete: () => { if (figs[active] !== prev) gsap.set(prev, { autoAlpha: 0 }); } });
      }
      const d = prev ? 0.38 : 0;
      gsap.set(next, { autoAlpha: 1 });
      gsap.set(parts(next), { y: 0 });
      gsap.fromTo(words(next), { yPercent: 110 * dir, rotate: 3 * dir }, { yPercent: 0, rotate: 0, duration: 1.1, stagger: 0.022, ease: 'expo.out', delay: d, overwrite: true });
      gsap.fromTo($('.voice__av', next), { scale: 0.4, rotate: -40 * dir, opacity: 0 }, { scale: 1, rotate: 0, opacity: 1, duration: 1, ease: 'back.out(2)', delay: d + 0.17, overwrite: true });
      gsap.fromTo($('.voice__who', next), { opacity: 0, x: 20 * dir }, { opacity: 1, x: 0, duration: 0.9, ease: 'expo.out', delay: d + 0.24, overwrite: true });
      if (prev) gsap.fromTo(mark, { scale: 0.7, rotate: -10 * dir, opacity: 0.2 }, { scale: 1, rotate: 0, opacity: 0.9, duration: 1.2, ease: 'expo.out', overwrite: true });
      if (prev) onChange?.(i);
    }
    restart();
  };

  // autoplay: the active chip's line fills, then the next voice speaks
  const restart = () => {
    prog?.kill();
    prog = gsap.fromTo($('.vl__p', items[active]), { scaleX: 0 }, { scaleX: 1, duration: DURATION, ease: 'none', paused: true, onComplete: () => go(active + 1, 1) });
    sync();
  };
  function sync() {
    const run = started && inView && !hovering && !userPaused && !document.hidden;
    if (prog) { if (run) prog.play(); else prog.pause(); }
    // announce changes only when the visitor is the one driving
    stage.setAttribute('aria-live', userPaused ? 'polite' : 'off');
  }
  function userActed() {
    if (!userPaused) setPaused(true);
  }

  pauseBtn.classList.toggle('is-paused', userPaused);
  pauseBtn.addEventListener('click', () => setPaused(!userPaused));
  $('#voicePrev').addEventListener('click', () => { userActed(); go(active - 1, -1); });
  $('#voiceNext').addEventListener('click', () => { userActed(); go(active + 1, 1); });
  box.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { hovering = true; sync(); } });
  box.addEventListener('pointerleave', () => { hovering = false; sync(); });
  box.addEventListener('focusin', () => { hovering = true; sync(); });
  box.addEventListener('focusout', (e) => { if (!box.contains(e.relatedTarget)) { hovering = false; sync(); } });
  box.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    userActed();
    const dir = e.key === 'ArrowRight' ? 1 : -1;
    go(active + dir, dir);
  });
  document.addEventListener('visibilitychange', sync);

  // swipe on touch screens
  let sx = null;
  let sy = 0;
  stage.addEventListener('pointerdown', (e) => { sx = e.clientX; sy = e.clientY; });
  stage.addEventListener('pointerup', (e) => {
    if (sx === null) return;
    const dx = e.clientX - sx;
    const dy = e.clientY - sy;
    sx = null;
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy)) return;
    userActed();
    const dir = dx < 0 ? 1 : -1;
    go(active + dir, dir);
  });

  figs.forEach((f) => gsap.set(f, { autoAlpha: 0 }));
  ScrollTrigger.create({ trigger: sec, start: 'top 60%', end: 'bottom 30%', onToggle: (s) => { inView = s.isActive; sync(); } });

  // entrance: rating counts up, stars light one by one, the first voice speaks
  const rate = $('.rating');
  const rateNum = $('#rateNum');
  const rateCount = $('#rateCount');
  rateNum.textContent = '0.0';
  rateCount.textContent = '0';
  gsap.set([rate, '.voices__bar', mark], { opacity: 0 });
  ScrollTrigger.create({
    trigger: sec,
    start: 'top 62%',
    once: true,
    onEnter: () => {
      const o = { r: 0, c: 0 };
      gsap.timeline()
        .fromTo(rate, { y: 30, opacity: 0, scale: 0.94 }, { y: 0, opacity: 1, scale: 1, duration: 1.2, ease: 'expo.out' })
        .to(o, { r: 5, c: 157, duration: 2, ease: 'expo.out', onUpdate: () => { rateNum.textContent = o.r.toFixed(1); rateCount.textContent = Math.round(o.c); } }, 0.2)
        .fromTo('.rating__stars svg', { scale: 0, rotate: -90, opacity: 0 }, { scale: 1, rotate: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'back.out(3)' }, 0.35)
        .add(() => rate.classList.add('is-shine'), 1.1)
        .fromTo(mark, { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 0.9, duration: 1.4, ease: 'expo.out' }, 0.2)
        .fromTo('.voices__bar', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out' }, 0.5)
        .add(() => { started = true; go(0, 1); }, 0.45);
    },
  });
}

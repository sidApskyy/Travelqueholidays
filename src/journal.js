import { vsrc } from './media.js';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// The Travel Que Journal — a 3D book that replaces the packages grid on the
// home page. Real page turns (CSS 3D) over photographic spreads: each left
// page is an actual Kashmir photograph printed like a journal page, each
// right page carries the itinerary text and a taped film polaroid. Scroll
// drives the turns; snow and mist drift through the stage on the spreads
// they belong to. No-GL still works (pure DOM/CSS); reduced motion keeps
// the card grid instead.

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const phone = () => innerWidth < 820;

/* ------------------------------------------------------------------ */
/* Inside cover (endpaper) — the only drawn page left in the book        */
/* ------------------------------------------------------------------ */
const C = { paper: '#f1ebdd', ink: '#26313d', snow: '#f8f6ef', ice: '#a9c8d8', pine: '#33503f', gold: '#d9a441', dusk: '#31405c' };

const ENDPAPER = `<svg viewBox="0 0 320 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="320" height="400" fill="${C.dusk}"/>
    <g fill="${C.paper}">${['52,60,1.4', '120,38,1.1', '210,52,1.5', '280,90,1.1', '80,140,1'].map((s, i) => { const [x, y, r] = s.split(','); return `<circle class="jf-twinkle" cx="${x}" cy="${y}" r="${r}" opacity="0.6" style="animation-delay:-${(i * 0.9).toFixed(1)}s"/>`; }).join('')}</g>
    <g stroke="${C.ink}" stroke-width="0.7" opacity="0.16" fill="none"><path d="M20 330 q40 -18 80 0 t80 0 t80 0 t40 -8"/><path d="M20 348 q40 -18 80 0 t80 0 t80 0 t40 -8"/><path d="M20 366 q40 -18 80 0 t80 0 t80 0 t40 -8"/></g>
    <g class="jf-spin"><circle cx="160" cy="180" r="86" fill="none" stroke="${C.gold}" stroke-width="1.4" opacity="0.55"/><circle cx="160" cy="180" r="70" fill="none" stroke="${C.gold}" stroke-width="0.7" opacity="0.35"/><path d="M160 92 v-9 M160 268 v9 M72 180 h-9 M248 180 h9" stroke="${C.gold}" stroke-width="1" opacity="0.5"/></g>
    <text x="160" y="196" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="54" fill="${C.gold}">TQ</text><text x="160" y="222" text-anchor="middle" font-size="10" letter-spacing="4" fill="${C.paper}" opacity="0.7">TRAVEL QUE</text>
    <rect x="14" y="14" width="292" height="372" fill="none" stroke="${C.gold}" stroke-width="1" opacity="0.4"/><rect x="22" y="22" width="276" height="356" fill="none" stroke="${C.gold}" stroke-width="0.5" opacity="0.25"/>
  </svg>`;

/* ------------------------------------------------------------------ */
/* The six spreads: cover, Classic, Honeymoon, Family, Group, colophon  */
/* Left pages are real photographs (720px film stills), right pages text. */
/* ------------------------------------------------------------------ */
const wa = (t) => `https://wa.me/917889401739?text=${encodeURIComponent(`Hello Travel Que Holidays, I would like a quote for ${t}. Dates: [ ]. Travellers: [ ]. Travelling from: [ ].`)}`;
const vid = (f) => (f == null ? '' : `<video class="jvid" muted loop playsinline preload="none" poster="/posters/v${f + 1}.jpg" data-src="${vsrc(f + 1)}"></video>`);

const SPREADS = [
  { cover: true, art: 'endpaper', film: 11, txt: { tag: '( Travel Que Holidays )', title: 'The Travel Que<br />Journal', route: 'Kashmir · in five chapters', desc: 'Four journeys we plan every week, bound like a travel journal. Turn the pages — each one opens a valley.', href: '#plan', cta: 'Begin the journey', wa: null } },
  { photo: '/posters/l/v13.jpg', cap: 'The road to Gulmarg', tilt: -1.2, film: 11, txt: { tag: 'Chapter one · Classic', title: 'Kashmir Classic', route: '5 nights · 6 days · four valleys', desc: 'A balanced first Kashmir holiday: lakeside mornings, mountain days and a night in the Pahalgam valley.', href: '/kashmir-classic-5-nights-6-days/', cta: 'Read the itinerary', wa: wa('Kashmir Classic') } },
  { photo: '/posters/l/v4.jpg', cap: 'Dal Lake at first light', tilt: 1.1, film: 18, txt: { tag: 'Chapter two · For two', title: 'Kashmir Honeymoon', route: '5 nights · 6 days · a slower rhythm', desc: 'Lake mornings, a private shikara, mountain days and long evenings — planned around the two of you.', href: '/kashmir-honeymoon/', cta: 'Read the itinerary', wa: wa('Kashmir Honeymoon') } },
  { photo: '/posters/l/v8.jpg', cap: 'The pine valley', tilt: -1.1, film: 6, txt: { tag: 'Chapter three · All ages', title: 'Family Holidays', route: 'Flexible pace · every generation', desc: 'Shorter drives, flexible days and stays that suit every room — children and grandparents alike.', href: '/family-holidays/', cta: 'Read the itinerary', wa: wa('a family holiday') } },
  { photo: '/posters/l/v24.jpg', cap: 'Fresh powder, Gulmarg', tilt: 1.3, film: 4, txt: { tag: 'Chapter four · Together', title: 'Group Tours', route: '10 travellers or sixty', desc: 'Rooming, vehicles, meals and timing planned together — one clear plan for the whole group.', href: '/group-holidays/', cta: 'Read the itinerary', wa: wa('a group tour') } },
  { photo: '/posters/l/v22.jpg', cap: 'The road ahead', tilt: -1.2, film: 22, txt: { tag: '( The last page )', title: 'Write your<br />own chapter', route: 'Pattan, Kashmir · NH1A', desc: 'Tell us your dates, group and travel style — we will shape the route, stays and price around you.', href: '#plan', cta: 'Plan my trip', wa: wa('a Kashmir trip') } },
];

const artHTML = (s) => (s.photo
  ? `<div class="jphoto" style="--tilt:${s.tilt || -1.2}deg"><img src="${s.photo}" alt="${s.cap || 'Kashmir'}" decoding="async"><span class="jcap">${s.cap || ''}</span></div>`
  : ENDPAPER);

const txtHTML = (t, film) => `
  ${film == null ? '' : `<span class="jframe">${vid(film)}</span>`}
  <span class="jtag">${t.tag}</span>
  <h3 class="jtitle">${t.title}</h3>
  <p class="jroute">${t.route}</p>
  <p class="jdesc">${t.desc}</p>
  <div class="jcta">
    <a class="jlink" href="${t.href}"${t.href.startsWith('#') ? ' data-scrollto="#plan"' : ''}>${t.cta} →</a>
    ${t.wa ? `<a class="jwa" href="${t.wa}" target="_blank" rel="noopener">WhatsApp us</a>` : ''}
  </div>`;

// k = index of the spread this face belongs to (folio numbers skip the cover)
const face = (s, side, k) => {
  const folio = k === 0 ? '' : `<span class="jfolio">${side === 'front' ? 2 * k + 2 : 2 * k + 1}</span>`;
  return `<div class="jface jface--${side}"><div class="pg"><div class="pg__art">${artHTML(s)}</div><div class="pg__txt${s.cover ? ' pg__txt--cover' : ''}">${txtHTML(s.txt, s.film)}</div>${folio}</div><i class="jshade" aria-hidden="true"></i><i class="jglint" aria-hidden="true"></i></div>`;
};

export function buildJournal({ stage, reduced = false, lenis } = {}) {
  const sec = $('#journal');
  if (!sec || reduced) return;
  const book = $('#book', sec);
  if (!book) return;
  const stageEl = sec.querySelector('.journal__stage');

  // static left page: the inside cover (state 0's left page)
  book.insertAdjacentHTML('beforeend', `<div class="jbase"><div class="pg"><div class="pg__art">${ENDPAPER}</div></div></div>`);

  // leaves: L_i front = right page of spread i, back = spread i+1's left page
  // (on phones each face is a full spread card: photo on top, text below)
  const leaves = SPREADS.map((s, i) => {
    const leaf = document.createElement('div');
    leaf.className = 'leaf';
    leaf.innerHTML = face(s, 'front', i) + (i < SPREADS.length - 1 ? face(SPREADS[i + 1], 'back', i + 1) : face(SPREADS[i], 'back', i));
    book.appendChild(leaf);
    return leaf;
  });

  const hint = document.createElement('div');
  hint.className = 'journal__hint';
  hint.innerHTML = '<span>Scroll — the journal opens</span><i></i>';
  stageEl?.appendChild(hint);
  const counter = document.createElement('div');
  counter.className = 'journal__counter';
  counter.innerHTML = '<b>00</b><i>/ 06</i>';
  stageEl?.appendChild(counter);
  const cnum = $('b', counter);

  // stage dressing: vignette, drifting dust, the shadow a turning page throws,
  // a chapter label, and the snow / mist that belong to particular spreads
  const cast = document.createElement('i');
  cast.className = 'jcast';
  const vignette = document.createElement('div');
  vignette.className = 'journal__vignette';
  const dust = document.createElement('div');
  dust.className = 'journal__dust';
  for (let i = 0; i < 8; i++) {
    const m = document.createElement('i');
    m.style.left = `${5 + ((i * 41) % 90)}%`;
    m.style.top = `${8 + ((i * 29) % 78)}%`;
    const sz = 2 + (i % 3);
    m.style.width = m.style.height = `${sz}px`;
    m.style.setProperty('--d', `${12 + ((i * 5) % 10)}s`);
    m.style.setProperty('--dl', `${-(i * 1.7).toFixed(1)}s`);
    dust.appendChild(m);
  }
  const snow = document.createElement('div');
  snow.className = 'journal__snow';
  for (let i = 0; i < 34; i++) {
    const f = document.createElement('i');
    const sz = 1.4 + Math.random() * 2.6;
    f.style.left = `${Math.random() * 100}%`;
    f.style.width = f.style.height = `${sz.toFixed(1)}px`;
    f.style.setProperty('--sway', `${((Math.random() * 2 - 1) * 4).toFixed(1)}vw`);
    f.style.setProperty('--fd', `${(8 + Math.random() * 9).toFixed(1)}s`);
    f.style.setProperty('--fdel', `${-(Math.random() * 14).toFixed(1)}s`);
    snow.appendChild(f);
  }
  const mist = document.createElement('div');
  mist.className = 'journal__mist';
  for (let i = 0; i < 4; i++) {
    const m = document.createElement('i');
    m.style.width = `${(30 + ((i * 13) % 22)).toFixed(0)}vw`;
    m.style.height = `${(15 + ((i * 7) % 10)).toFixed(0)}vh`;
    m.style.left = `${(-12 + ((i * 31) % 62)).toFixed(0)}%`;
    m.style.top = `${(4 + ((i * 23) % 72)).toFixed(0)}%`;
    m.style.setProperty('--md', `${(26 + ((i * 11) % 18)).toFixed(0)}s`);
    m.style.setProperty('--mdl', `${-(i * 5.3).toFixed(1)}s`);
    mist.appendChild(m);
  }
  const chap = document.createElement('div');
  chap.className = 'journal__chap';
  stageEl?.append(cast, vignette, dust, snow, mist, chap);

  // the packages grid was the fallback; the journal is the show
  const pk = $('.packages');
  if (pk) { pk.style.display = 'none'; pk.removeAttribute('data-section'); pk.removeAttribute('data-card'); pk.removeAttribute('data-video'); }
  document.body.classList.add('journal-on');

  const TURNS = SPREADS.length - 1; // leaves L0..L4 turn; L5 is the last right page
  const U = 5.9; // scroll units across the section (turns + dwell + settle)
  const smooth = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
  const mobile = phone();

  const setH = () => { sec.style.height = `${Math.round(innerHeight * (0.75 + U * (mobile ? 0.66 : 0.92) + 0.45))}px`; };
  setH();

  // the video that belongs to each visible spread: the right page on desktop,
  // the just-landed card on phones
  const stateVideo = SPREADS.map((s, k) => {
    if (k === 0) return $('.jface--front .jvid', leaves[0]);
    return mobile ? $('.jface--back .jvid', leaves[k - 1]) : $('.jface--front .jvid', leaves[k]);
  });

  let active = -1;
  const playVideo = (k) => {
    stateVideo.forEach((v, i) => {
      if (!v) return;
      if (i === k) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); } else v.pause();
    });
  };

  const faces = leaves.map((l) => ({
    front: $('.jface--front', l), back: $('.jface--back', l),
    frontTxt: $('.jface--front .pg__txt', l), backTxt: $('.jface--back .pg__txt', l),
  }));
  const jbase = $('.jbase', book);

  const drive = (p) => {
    const fs = leaves.map((_, i) => (i < TURNS ? smooth((p * U - i * (U / TURNS)) / 0.82) : 0));
    const turned = fs.filter((f) => f > 0.985).length; // settled turns so far
    let cur = 0;
    fs.forEach((f, i) => { if (f > 0.72) cur = Math.min(i + 1, SPREADS.length - 1); });

    let castK = 0;
    leaves.forEach((leaf, i) => {
      const f = fs[i];
      if (i >= TURNS) {
        const z = (-i * 0.7).toFixed(2);
        leaf.style.transform = mobile ? `translateZ(${z}px) rotateX(0deg)` : `translateZ(${z}px) rotateY(0deg)`;
        leaf.style.setProperty('--open', '0');
        leaf.style.setProperty('--shade', '0');
        leaf.style.setProperty('--f', '0');
      } else {
        const rot = -180 * f;
        const z = i === 0 ? 0 : (-i * 0.7) + f * (i * 1.4);
        leaf.style.transform = mobile ? `translateZ(${z.toFixed(2)}px) rotateX(${(rot * 0.96).toFixed(2)}deg)` : `translateZ(${z.toFixed(2)}px) rotateY(${rot.toFixed(2)}deg)`;
        // the landed left page settles as its leaf completes the turn
        leaf.style.setProperty('--open', smooth((f - 0.86) / 0.14).toFixed(3));
        // the turning page darkens as it tips away from the light
        const sh = Math.sin(Math.PI * f);
        leaf.style.setProperty('--shade', sh.toFixed(3));
        leaf.style.setProperty('--f', f.toFixed(3));
        if (sh > castK) castK = sh;
      }
      // covered faces leave the tab order and the paint list (visibility, not display);
      // a turning leaf shows both faces, and the next right page is revealed beneath it
      const mid = f > 0.001 && f < 0.999;
      const { front, back } = faces[i];
      front.style.visibility = (mid || (mobile ? i === 0 && turned === 0 : i === turned || i === turned + 1)) ? 'visible' : 'hidden';
      back.style.visibility = (mid || i === turned - 1) ? 'visible' : 'hidden';
      const fActive = mid || (mobile ? i === 0 && turned === 0 : i === turned || i === turned + 1);
      const bActive = mid || i === turned - 1;
      faces[i].frontTxt.inert = !fActive;
      faces[i].backTxt.inert = !bActive;
    });
    if (cast) {
      cast.style.opacity = (castK * 0.5).toFixed(3);
      cast.style.setProperty('--castk', castK.toFixed(3));
    }
    if (jbase) jbase.style.visibility = turned === 0 ? 'visible' : 'hidden';

    if (cur !== active) {
      active = cur;
      cnum.textContent = String(cur + 1).padStart(2, '0');
      if (chap) chap.textContent = SPREADS[cur].cover ? 'The Travel Que Journal' : `${SPREADS[cur].txt.tag.replace(/[()·]/g, ' ').replace(/\s+/g, ' ').trim()}`;
      stageEl?.classList.toggle('is-snow', cur === 4);
      stageEl?.classList.toggle('is-mist', cur === 1 || cur === 2);
      stage?.setVideo?.(SPREADS[cur].film);
      playVideo(cur);
      hint.style.opacity = cur > 0 ? '0' : '';
    }

    // the book settles onto the "table" as the section pins into place;
    // stage opacity = whichever is further along: approaching into view, or pinned
    const ip = smooth(Math.min(1, p / 0.075));
    curP = p;
    setStageOp();
    book.style.setProperty('--settle', ip.toFixed(3));
    book.style.setProperty('--bs', (0.94 + 0.06 * ip).toFixed(4));
  };

  let curP = 0;
  let enterP = 0;
  const setStageOp = () => {
    if (!stageEl) return;
    stageEl.style.opacity = Math.max(smooth(Math.min(1, enterP)), smooth(Math.min(1, curP / 0.075))).toFixed(3);
  };

  drive(0);
  const st = ScrollTrigger.create({ trigger: sec, start: 'top top', end: 'bottom bottom', onUpdate: (s) => drive(s.progress) });
  // fade the stage in while it is still scrolling up into view, before it pins
  const enterSt = ScrollTrigger.create({
    trigger: stageEl || sec, start: 'top 94%', end: 'top 40%',
    onUpdate: (s) => { enterP = s.progress; setStageOp(); },
  });
  requestAnimationFrame(() => { enterP = enterSt.progress; drive(st.progress); });
  addEventListener('resize', () => { setH(); ScrollTrigger.refresh(); });
}

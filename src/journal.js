import { vsrc } from './media.js';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// The Travel Que Journal — a 3D pop-up book that replaces the packages grid on the
// home page. Real page turns (CSS 3D) with per-page shading and a shadow cast on
// the spread below, paper-cut dioramas that rise on each left page, and living
// scenes inside (waterfall spray, lake shimmer, butterflies, snowfall, starlight).
// The spread's own film plays as a taped polaroid on the text page while the
// shared background film follows. No-GL still works (pure DOM/CSS); reduced
// motion keeps the card grid instead.

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const phone = () => innerWidth < 820;

/* ------------------------------------------------------------------ */
/* Paper-cut dioramas (inline SVG, layered so they can "pop" upward)     */
/* ------------------------------------------------------------------ */
const C = { paper: '#f1ebdd', ink: '#26313d', snow: '#f8f6ef', ice: '#a9c8d8', pine: '#33503f', gold: '#d9a441', dusk: '#31405c' };
const lyr = (d, inner) => `<g class="lyr" style="--lift:${d}">${inner}</g>`;

const ART = {
  endpaper: `<svg viewBox="0 0 320 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="320" height="400" fill="${C.dusk}"/>
    ${lyr(0, `<g fill="${C.paper}">${['52,60,1.4', '120,38,1.1', '210,52,1.5', '280,90,1.1', '80,140,1'].map((s, i) => { const [x, y, r] = s.split(','); return `<circle class="jf-twinkle" cx="${x}" cy="${y}" r="${r}" opacity="0.6" style="animation-delay:-${(i * 0.9).toFixed(1)}s"/>`; }).join('')}</g>
    <g stroke="${C.ink}" stroke-width="0.7" opacity="0.16" fill="none"><path d="M20 330 q40 -18 80 0 t80 0 t80 0 t40 -8"/><path d="M20 348 q40 -18 80 0 t80 0 t80 0 t40 -8"/><path d="M20 366 q40 -18 80 0 t80 0 t80 0 t40 -8"/></g>`)}
    ${lyr(1, `<g class="jf-spin"><circle cx="160" cy="180" r="86" fill="none" stroke="${C.gold}" stroke-width="1.4" opacity="0.55"/><circle cx="160" cy="180" r="70" fill="none" stroke="${C.gold}" stroke-width="0.7" opacity="0.35"/><path d="M160 92 v-9 M160 268 v9 M72 180 h-9 M248 180 h9" stroke="${C.gold}" stroke-width="1" opacity="0.5"/></g>`)}
    ${lyr(2, `<text x="160" y="196" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="54" fill="${C.gold}">TQ</text><text x="160" y="222" text-anchor="middle" font-size="10" letter-spacing="4" fill="${C.paper}" opacity="0.7">TRAVEL QUE</text>
    <rect x="14" y="14" width="292" height="372" fill="none" stroke="${C.gold}" stroke-width="1" opacity="0.4"/><rect x="22" y="22" width="276" height="356" fill="none" stroke="${C.gold}" stroke-width="0.5" opacity="0.25"/>`)}
  </svg>`,
  paper: `<svg viewBox="0 0 320 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="320" height="400" fill="${C.paper}"/>
    ${lyr(0, `<g stroke="${C.ink}" stroke-width="0.8" opacity="0.14" fill="none"><path d="M-10 330 Q 80 250 170 320 T 340 300"/><path d="M-10 350 Q 90 280 180 345 T 340 330"/><path d="M-10 370 Q 100 310 190 372 T 340 355"/></g>`)}
    ${lyr(1, `<g stroke="${C.ink}" stroke-width="0.6" opacity="0.1" fill="none"><path d="M40 60 h240 M40 76 h240 M40 92 h160"/></g>`)}
    ${lyr(2, `<g transform="translate(160 200)"><path d="M-60 40 L-18 -22 L-6 6 L8 -30 L26 12 L44 -14 L62 40 Z" fill="${C.ice}" opacity="0.9"/><circle cx="0" cy="-52" r="14" fill="${C.gold}" opacity="0.85"/></g>`)}
  </svg>`,
  peaks: `<svg viewBox="0 0 320 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="jSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe9f0"/><stop offset="1" stop-color="#f4ecd9"/></linearGradient></defs>
    <rect width="320" height="400" fill="url(#jSky)"/>
    ${lyr(0, `<circle cx="48" cy="66" r="22" fill="${C.gold}" opacity="0.5"/>
    <path d="M0 210 L60 120 L110 190 L160 90 L220 180 L270 110 L320 190 L320 400 L0 400 Z" fill="${C.ice}" opacity="0.75"/>
    <path d="M160 90 L176 118 L166 116 L158 126 L150 114 L142 118 Z" fill="${C.snow}"/>`)}
    ${lyr(1, `<g class="jf-bird"><path d="M30 84 q5 -6 10 0 q5 -6 10 0" fill="none" stroke="${C.ink}" stroke-width="1.6" stroke-linecap="round"/></g>
    <g class="jf-bird" style="animation-delay:-7s"><path d="M250 60 q4 -5 8 0 q4 -5 8 0" fill="none" stroke="${C.ink}" stroke-width="1.3" stroke-linecap="round"/></g>
    <path d="M0 260 L70 170 L130 240 L190 150 L250 230 L320 160 L320 400 L0 400 Z" fill="${C.pine}" opacity="0.85"/>
    <path d="M190 150 L204 172 L194 170 L186 180 L178 168 L170 172 Z" fill="${C.snow}"/>
    <g fill="${C.dusk}" opacity="0.85"><path d="M18 332 l10 -34 10 34 Z"/><path d="M28 336 h20 v-9 h-20 Z"/><path d="M270 324 l9 -30 9 30 Z"/><path d="M279 328 h18 v-8 h-18 Z"/></g>`)}
    ${lyr(2, `<path d="M228 400 L244 210 L262 400 Z" fill="${C.dusk}"/>
    <rect class="jf-fall" x="231" y="236" width="8" height="112" rx="4" fill="#dceef7" opacity="0.45" style="animation-duration:1.5s;animation-delay:-.3s"/>
    <rect class="jf-fall" x="240" y="214" width="5.5" height="136" rx="2.75" fill="#dceef7" opacity="0.85"/>
    <rect class="jf-fall" x="251" y="228" width="3.5" height="108" rx="1.75" fill="#eaf6fb" opacity="0.7" style="animation-duration:.7s;animation-delay:-.4s"/>
    <rect class="jf-fall" x="258" y="242" width="2.5" height="86" rx="1.25" fill="#f2faff" opacity="0.6" style="animation-duration:.55s;animation-delay:-.15s"/>
    <ellipse cx="252" cy="352" rx="38" ry="7.5" fill="#e6f2f8" class="jf-shim"/>
    <ellipse class="jf-mist" cx="252" cy="344" rx="46" ry="12" fill="#ffffff" opacity="0.5"/>
    <ellipse class="jf-mist" cx="238" cy="370" rx="62" ry="10" fill="#ffffff" opacity="0.35" style="animation-delay:-1.6s"/>`)}
  </svg>`,
  lake: `<svg viewBox="0 0 320 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="jDawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9d9bd"/><stop offset="0.55" stop-color="#f2e4cd"/><stop offset="0.56" stop-color="#a9c8d8"/><stop offset="1" stop-color="#7fa8bf"/></linearGradient></defs>
    <rect width="320" height="400" fill="url(#jDawn)"/>
    ${lyr(0, `<circle cx="228" cy="118" r="34" fill="${C.gold}" opacity="0.9"/><circle cx="228" cy="118" r="50" fill="${C.gold}" opacity="0.14"/>
    <path d="M0 225 L50 165 L110 220 L170 160 L230 215 L320 170 L320 240 L0 240 Z" fill="${C.pine}" opacity="0.55"/>
    <g class="jf-bird"><path d="M60 96 q4 -5 8 0 q4 -5 8 0" fill="none" stroke="${C.ink}" stroke-width="1.4" stroke-linecap="round"/></g>`)}
    ${lyr(1, `<rect x="0" y="238" width="320" height="162" fill="#8fb4c9" opacity="0.85"/>
    <g fill="#ffffff">${[[70, 268, 26, 1.6, 0], [140, 286, 40, 1.8, -1.4], [210, 262, 30, 1.4, -2.6], [90, 322, 52, 1.7, -0.8], [180, 348, 44, 1.5, -2], [250, 316, 34, 1.6, -1.1], [120, 372, 60, 1.8, -3.2]].map(([x, y, w, h, dl]) => `<rect class="jf-shim" x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="#ffffff" style="animation-delay:${dl}s"/>`).join('')}</g>
    <g class="jf-boat"><g class="jf-rock"><path d="M96 268 q40 14 84 0 l-8 14 q-34 8 -68 0 Z" fill="${C.dusk}"/><rect x="128" y="238" width="30" height="22" rx="4" fill="${C.paper}"/><path d="M126 240 L143 224 L160 240 Z" fill="${C.gold}"/></g></g>
    <ellipse cx="72" cy="352" rx="8" ry="2.6" fill="${C.pine}" opacity="0.45"/><ellipse cx="252" cy="368" rx="10" ry="3" fill="${C.pine}" opacity="0.4"/><ellipse cx="200" cy="330" rx="6" ry="2" fill="${C.pine}" opacity="0.35"/>`)}
    ${lyr(2, `<ellipse class="jf-mist" cx="80" cy="252" rx="90" ry="10" fill="#ffffff" opacity="0.4"/>
    <ellipse class="jf-mist" cx="250" cy="300" rx="110" ry="8" fill="#ffffff" opacity="0.3" style="animation-delay:-2s"/>
    <g class="jf-cloud" opacity="0.6"><ellipse cx="96" cy="52" rx="30" ry="10" fill="#ffffff"/><ellipse cx="120" cy="45" rx="20" ry="9" fill="#ffffff"/><ellipse cx="76" cy="46" rx="16" ry="7" fill="#ffffff"/></g>`)}
  </svg>`,
  meadow: `<svg viewBox="0 0 320 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="jMeadow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8e6d2"/><stop offset="1" stop-color="#f4ecd4"/></linearGradient></defs>
    <rect width="320" height="400" fill="url(#jMeadow)"/>
    ${lyr(0, `<circle cx="70" cy="80" r="26" fill="${C.gold}" opacity="0.8"/>
    <path d="M0 240 Q 90 190 180 235 T 320 225 L320 400 L0 400 Z" fill="${C.pine}" opacity="0.5"/>
    <g class="jf-cloud" opacity="0.55"><ellipse cx="228" cy="58" rx="32" ry="11" fill="#ffffff"/><ellipse cx="254" cy="49" rx="20" ry="9" fill="#ffffff"/><ellipse cx="66" cy="44" rx="26" ry="8" fill="#ffffff" opacity="0.8"/></g>`)}
    ${lyr(1, `<path d="M0 300 Q 80 250 170 295 T 320 285 L320 400 L0 400 Z" fill="#7ba05b"/>
    <g fill="${C.pine}"><path d="M52 268 l14 -44 14 44 Z"/><path d="M44 272 h28 v-8 h-28 Z"/><path d="M238 262 l12 -38 12 38 Z"/><path d="M230 266 h26 v-7 h-26 Z"/><path d="M286 276 l10 -30 10 30 Z"/></g>
    <g>${[[86, 336, C.gold], [128, 356, '#fff'], [168, 330, C.gold], [214, 358, '#fff'], [258, 340, C.gold], [296, 366, '#fff'], [60, 372, '#fff'], [180, 378, C.gold]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="1.7" fill="${c}" opacity="0.75"/>`).join('')}</g>`)}
    ${lyr(2, `<g class="jf-pony"><ellipse cx="120" cy="330" rx="20" ry="10" fill="${C.dusk}"/><circle cx="140" cy="318" r="7" fill="${C.dusk}"/><path d="M112 336 v10 M128 336 v10" stroke="${C.dusk}" stroke-width="3"/></g>
    <g class="jf-pony" style="animation-delay:-1.2s"><ellipse cx="196" cy="344" rx="18" ry="9" fill="${C.dusk}"/><circle cx="214" cy="333" r="6" fill="${C.dusk}"/><path d="M188 350 v9 M204 350 v9" stroke="${C.dusk}" stroke-width="3"/></g>
    <g class="jf-flit"><ellipse cx="86" cy="300" rx="3.4" ry="2.2" fill="${C.gold}"/><ellipse cx="92" cy="300" rx="3.4" ry="2.2" fill="${C.gold}"/><line x1="89" y1="297" x2="89" y2="304" stroke="${C.ink}" stroke-width="0.8"/></g>
    <g class="jf-flit" style="animation-delay:-3.4s;animation-duration:8s"><ellipse cx="238" cy="312" rx="3" ry="2" fill="#e8b64c"/><ellipse cx="243" cy="312" rx="3" ry="2" fill="#e8b64c"/><line x1="240.5" y1="309.5" x2="240.5" y2="315" stroke="${C.ink}" stroke-width="0.7"/></g>`)}
  </svg>`,
  snow: `<svg viewBox="0 0 320 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="jSnow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe8ef"/><stop offset="1" stop-color="#f6f4ee"/></linearGradient></defs>
    <rect width="320" height="400" fill="url(#jSnow)"/>
    ${lyr(0, `<path d="M0 200 L70 90 L130 170 L200 70 L260 160 L320 100 L320 220 L0 220 Z" fill="${C.ice}"/>
    <path d="M70 90 L84 112 L72 110 L64 120 L56 108 L48 112 Z M200 70 L212 90 L202 88 L194 98 L186 86 L178 90 Z" fill="${C.snow}"/>`)}
    ${lyr(1, `<path d="M0 400 L40 190 L96 320 L150 150 L210 300 L260 170 L320 280 L320 400 Z" fill="${C.paper}"/>
    <path d="M0 400 L30 260 L80 340 L140 210 L200 330 L250 240 L320 320 L320 400 Z" fill="#e8edf2"/>
    <path d="M34 392 q74 -30 148 -10 t118 8" fill="none" stroke="${C.dusk}" stroke-width="1.5" opacity="0.4" stroke-dasharray="5 7" stroke-linecap="round"/>
    <g fill="${C.dusk}" opacity="0.9"><path d="M8 396 l9 -30 9 30 Z"/><path d="M292 396 l8 -26 8 26 Z"/><path d="M16 400 h18 v-7 h-18 Z"/><path d="M288 400 h16 v-6 h-16 Z"/></g>`)}
    ${lyr(2, `<line x1="60" y1="122" x2="280" y2="62" stroke="${C.dusk}" stroke-width="1" opacity="0.55"/>
    <line x1="126" y1="100" x2="126" y2="114" stroke="${C.dusk}" stroke-width="1" opacity="0.55"/><line x1="212" y1="84" x2="212" y2="98" stroke="${C.dusk}" stroke-width="1" opacity="0.55"/>
    <g class="jf-gondola"><rect x="118" y="88" width="16" height="10" rx="3" fill="#c0392b"/><rect x="206" y="72" width="16" height="10" rx="3" fill="#c0392b"/></g>
    <g fill="#ffffff">${[[40, 30, 2.2, 6, 0], [90, 90, 1.6, 4.6, -1], [150, 24, 2.6, 7.4, -2], [230, 110, 1.8, 5.2, -.5], [290, 50, 2.2, 6.6, -1.6], [60, 170, 1.5, 4.2, -2.4], [200, 160, 1.7, 5.8, -.9], [120, 60, 2, 7, -3.1], [260, 190, 1.4, 4.8, -1.3], [30, 230, 1.8, 5.4, -2.8], [170, 130, 1.5, 6.2, -.3], [300, 140, 1.6, 4.4, -1.9]].map(([x, y, r, d, dl]) => `<circle class="jf-flake" cx="${x}" cy="${y}" r="${r}" style="animation-duration:${d}s;animation-delay:${dl}s"/>`).join('')}</g>`)}
  </svg>`,
  moon: `<svg viewBox="0 0 320 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="jNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d2a44"/><stop offset="1" stop-color="#31405c"/></linearGradient></defs>
    <rect width="320" height="400" fill="url(#jNight)"/>
    ${lyr(0, `<circle cx="238" cy="86" r="54" fill="${C.paper}" opacity="0.10"/><circle cx="238" cy="86" r="30" fill="${C.paper}" opacity="0.95"/><circle cx="228" cy="78" r="26" fill="${C.dusk}" opacity="0.35"/>
    <g fill="${C.paper}">${[[40, 50, 1.6, 0], [110, 34, 1.2, -1.1], [180, 60, 1.5, -2.2], [270, 150, 1.3, -.6], [70, 130, 1.4, -1.7], [150, 110, 1.1, -.3], [300, 200, 1.4, -2.8], [24, 200, 1.2, -1.4]].map(([x, y, r, dl]) => `<circle class="jf-twinkle" cx="${x}" cy="${y}" r="${r}" opacity="0.7" style="animation-delay:${dl}s"/>`).join('')}</g>`)}
    ${lyr(1, `<path d="M0 240 L60 150 L120 220 L190 130 L260 210 L320 160 L320 400 L0 400 Z" fill="#22304a"/>
    <path d="M0 400 L0 356 Q160 322 320 372 L320 400 Z" fill="${C.snow}" opacity="0.92"/>`)}
    ${lyr(2, `<g class="jf-cloud" opacity="0.3"><ellipse cx="150" cy="58" rx="36" ry="11" fill="#31405c"/><ellipse cx="178" cy="49" rx="24" ry="10" fill="#31405c"/></g>
    <path d="M120 400 C 150 340 170 320 200 300" fill="none" stroke="${C.gold}" stroke-width="2" opacity="0.5" stroke-dasharray="1 7" stroke-linecap="round"/>
    <g transform="translate(48 332)"><rect x="0" y="10" width="30" height="20" fill="#1a2740"/><path d="M-4 11 L15 -6 L34 11 Z" fill="${C.dusk}"/><rect class="jf-glow" x="11" y="17" width="8" height="8" fill="${C.gold}"/><path class="jf-mist" d="M15 -8 q5 -8 0 -16 q-4 -6 1 -12" fill="none" stroke="#aeb9c6" stroke-width="1.6" opacity="0.55"/></g>`)}
  </svg>`,
};

/* ------------------------------------------------------------------ */
/* The six spreads: cover, Classic, Honeymoon, Family, Group, colophon  */
/* ------------------------------------------------------------------ */
const wa = (t) => `https://wa.me/917889401739?text=${encodeURIComponent(`Hello Travel Que Holidays, I would like a quote for ${t}. Dates: [ ]. Travellers: [ ]. Travelling from: [ ].`)}`;
const vid = (f) => (f == null ? '' : `<video class="jvid" muted loop playsinline preload="none" poster="/posters/v${f + 1}.jpg" data-src="${vsrc(f + 1)}"></video>`);

const SPREADS = [
  { diapo: 'endpaper', film: 11, txt: { tag: '( The Travel Que Journal )', title: 'Kashmir,<br />in five chapters', route: 'Srinagar · Gulmarg · Pahalgam · Sonamarg', desc: 'Four journeys we plan every week, bound like a travel journal. Turn the pages — each one opens a valley.', href: '#journal', cta: 'Begin the journey', wa: null } },
  { diapo: 'peaks', film: 11, txt: { tag: 'Chapter one · Classic', title: 'Kashmir Classic', route: '5 nights · 6 days · four valleys', desc: 'A balanced first Kashmir holiday: lakeside mornings, mountain days and a night in the Pahalgam valley.', href: '/kashmir-classic-5-nights-6-days/', cta: 'Read the itinerary', wa: wa('Kashmir Classic') } },
  { diapo: 'lake', film: 18, txt: { tag: 'Chapter two · For two', title: 'Kashmir Honeymoon', route: '5 nights · 6 days · a slower rhythm', desc: 'Lake mornings, a private shikara, mountain days and long evenings — planned around the two of you.', href: '/kashmir-honeymoon/', cta: 'Read the itinerary', wa: wa('Kashmir Honeymoon') } },
  { diapo: 'meadow', film: 6, txt: { tag: 'Chapter three · All ages', title: 'Family Holidays', route: 'Flexible pace · every generation', desc: 'Shorter drives, flexible days and stays that suit every room — children and grandparents alike.', href: '/family-holidays/', cta: 'Read the itinerary', wa: wa('a family holiday') } },
  { diapo: 'snow', film: 4, txt: { tag: 'Chapter four · Together', title: 'Group Tours', route: '10 travellers or sixty', desc: 'Rooming, vehicles, meals and timing planned together — one clear plan for the whole group.', href: '/group-holidays/', cta: 'Read the itinerary', wa: wa('a group tour') } },
  { diapo: 'moon', film: 22, txt: { tag: '( The last page )', title: 'Write your<br />own chapter', route: 'Pattan, Kashmir · NH1A', desc: 'Tell us your dates, group and travel style — we will shape the route, stays and price around you.', href: '#plan', cta: 'Plan my trip', wa: wa('a Kashmir trip') } },
];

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

const face = (s, side) => `<div class="jface jface--${side}"><div class="pg"><div class="pg__art">${ART[s.diapo]}</div><div class="pg__txt">${txtHTML(s.txt, s.film)}</div></div><i class="jshade" aria-hidden="true"></i></div>`;

export function buildJournal({ stage, reduced = false, lenis } = {}) {
  const sec = $('#journal');
  if (!sec || reduced) return;
  const book = $('#book', sec);
  if (!book) return;
  const stageEl = sec.querySelector('.journal__stage');

  // static left page: the inside cover (state 0's left page)
  book.insertAdjacentHTML('beforeend', `<div class="jbase"><div class="pg"><div class="pg__art">${ART.endpaper}</div></div></div>`);

  // leaves: L_i front = right page of state i, back = state i+1 (art for left page / full card on phones)
  const leaves = SPREADS.map((s, i) => {
    const leaf = document.createElement('div');
    leaf.className = 'leaf';
    leaf.innerHTML = face(s, 'front') + (i < SPREADS.length - 1 ? face(SPREADS[i + 1], 'back') : face(SPREADS[i], 'back'));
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
  // and a small chapter label that follows the counter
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
  const chap = document.createElement('div');
  chap.className = 'journal__chap';
  stageEl?.append(cast, vignette, dust, chap);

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
      } else {
        const rot = -180 * f;
        const z = i === 0 ? 0 : (-i * 0.7) + f * (i * 1.4);
        leaf.style.transform = mobile ? `translateZ(${z.toFixed(2)}px) rotateX(${(rot * 0.96).toFixed(2)}deg)` : `translateZ(${z.toFixed(2)}px) rotateY(${rot.toFixed(2)}deg)`;
        // the landed left page's diorama rises once its leaf has settled
        leaf.style.setProperty('--open', smooth((f - 0.86) / 0.14).toFixed(3));
        // the turning page darkens as it tips away from the light
        const sh = Math.sin(Math.PI * f);
        leaf.style.setProperty('--shade', sh.toFixed(3));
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
      if (chap) chap.textContent = SPREADS[cur].txt.tag.replace(/[()]/g, ' ').replace(/\s+/g, ' ').trim();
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

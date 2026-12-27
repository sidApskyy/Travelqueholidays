// Generates every sub-page from site/content.mjs + the shared chrome sliced out of index.html.
// Output: <slug>/index.html, 404.html, public/sitemap.xml. Runs before `dev` and `build`.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages, notFound, TOURS } from '../site/content.mjs';
import { FILMS, REEL } from '../src/films.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ORIGIN = 'https://travelqueholidays.com';
const WA = 'https://wa.me/917889401739';
const GOOGLE = 'https://share.google/5OdGqkDsnxmw11OVU';
const MAPS = 'https://www.google.com/maps/search/?api=1&query=TravelQue%20Holidays%20Pattan%20Jammu%20and%20Kashmir';
const ARROW = '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

const home = fs.readFileSync(path.join(root, 'index.html'), 'utf8').replace(/\r\n/g, '\n');
const slice = (from, to, incl = false) => {
  const a = home.indexOf(from);
  const b = home.indexOf(to, a + from.length);
  if (a < 0 || b < 0) throw new Error(`chrome marker missing in index.html: ${a < 0 ? from : to}`);
  return home.slice(a, incl ? b + to.length : b);
};
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const pad = (n) => String(n).padStart(2, '0');
const wa = (topic) => `${WA}?text=${encodeURIComponent(`Hello Travel Que Holidays, I would like a quote for ${topic}. Dates: [ ]. Travellers: [ ]. Travelling from: [ ].`)}`;
const url = (slug) => (slug ? `/${slug}/` : '/');

/* ---------- chrome shared with the home page ---------- */
const FONTS = slice('<!-- FONTS', '</noscript>', true);
// every page of the site, for the burger menu on sub-pages (the home page keeps
// its own scene list — those anchors only exist there)
const MENU = [
  ['/', 'Home'],
  ['/kashmir-srinagar/', 'Srinagar'], ['/kashmir-gulmarg/', 'Gulmarg'],
  ['/kashmir-pahalgam/', 'Pahalgam'], ['/kashmir-sonamarg/', 'Sonamarg'],
  ['/kashmir-classic-5-nights-6-days/', 'Kashmir Classic'], ['/kashmir-honeymoon/', 'Honeymoon'],
  ['/family-holidays/', 'Family holidays'], ['/group-holidays/', 'Group tours'],
  ['/gallery/', 'Gallery'], ['/reviews/', 'Reviews'], ['/about-us/', 'Our story'], ['/contact/', 'Contact'],
];
const menuList = `<ul class="menu__list">
${MENU.map(([h, t], i) => `        <li><a href="${h}"><small>${pad(i + 1)}</small><span>${esc(t)}</span></a></li>`).join('\n')}
        <li><a href="#plan" data-scrollto="#plan"><small>${pad(MENU.length + 1)}</small><span>Plan your trip</span></a></li>
      </ul>`;
// the header block, logo retargeted to the home page, menu list swapped for page links
const TOP = slice('<a class="skip"', '<main id="top">')
  .replace('<a href="#top" class="logo" data-scrollto="#top"', '<a href="/" class="logo"')
  .replace(/<ul class="menu__list">[\s\S]*?<\/ul>/, menuList);
const REVIEWS = slice('<section class="reviews"', '<!-- 07 WHY -->');
const PLANNER = slice('<form class="planner"', '<p class="planner__note" id="planNote" role="status" aria-live="polite"></p>', true);
const BOTTOM = home.slice(home.indexOf('<!-- FOOTER -->'));
// the film reel is a home-page scene; the gallery page reuses it verbatim,
// renamed so its letterbox label does not collide with the page's own "Gallery" hero
const REEL_HTML = slice('<section class="reel"', '</section>', true).replace('data-section="Gallery"', 'data-section="The reel"');

/* ---------- scenes ---------- */
const attrs = (s, card, extra = '') => `data-section="${esc(s.name)}"${s.film != null ? ` data-video="${s.film}"` : ''} data-card="${card}"${s.letterbox ? ` data-letterbox="${esc(s.letterbox)}"` : ''}${extra}`;
const h2 = (h, cls = 'h2') => `<h2 class="${cls}" data-lines>${esc(h[0])}<br /><em>${esc(h[1])}</em></h2>`;
const sechead = (s, cls = '') => `<div class="sechead ${cls}">
          <span class="label">${esc(s.label)}</span>
          ${h2(s.h, s.xl ? 'h2 h2--xl' : 'h2')}${s.p ? `\n          <p class="sechead__p" data-reveal>${esc(s.p)}</p>` : ''}
        </div>`;

const scene = {
  hero: (p) => `<section class="hero hero--page" data-section="${esc(p.name)}" data-video="${p.film}" data-card-from="hero" data-card="heroEnd">
      <div class="sticky">
        <div class="hero__eyebrow"><span class="line"></span> <a href="/">Travel Que Holidays</a> · ${esc(p.kind === 'Travel Que' ? p.name : p.kind)}</div>
        <h1 class="hero__title" aria-label="${esc(p.rows.map((r) => r[0]).join(' '))}">
${p.rows.map(([t, em], i) => `          <span class="hero__row hero__row--${i + 1}"><${em ? 'em' : 'span'} data-chars>${esc(t)}</${em ? 'em' : 'span'}></span>`).join('\n')}
        </h1>
        <div class="hero__foot">
          <p class="hero__lead">${esc(p.lead)}</p>
          <a class="btn btn--solid" data-magnetic href="#plan" data-scrollto="#plan"><span>${esc(p.cta)}</span>${ARROW}</a>
        </div>
        <ul class="hero__stats">
${p.stats.map(([b, s]) => `          <li><b>${esc(b)}</b><span>${esc(s)}</span></li>`).join('\n')}
        </ul>
        <div class="scrollcue"><i></i><span>Scroll to begin</span></div>
      </div>
    </section>`,

  story: (s) => `<section class="manifesto" ${attrs({ name: 'The story', ...s }, 'manifesto')}>
      <div class="wrap manifesto__wrap">
        <span class="label">${esc(s.label)}</span>
        <p class="manifesto__text" data-words data-keys="${esc(s.keys || '')}">${esc(s.text)}</p>
        <div class="manifesto__sig"><span>${esc(s.sig[0])}</span><span>${esc(s.sig[1])}</span></div>
      </div>
    </section>`,

  chapters: (s) => {
    const n = s.items.length;
    return `<section class="dest" id="chapters" ${attrs(s, 'dest')} style="--n:${n}">
      <div class="sticky">
        <div class="dest__head">
          <span class="label">${esc(s.label)}</span>
          <ol class="dest__index" id="destIndex">
${s.items.map((c, i) => `            <li${i ? '' : ' class="is-active"'} data-i="${i}"><span>${pad(i + 1)}</span>${s.days ? `Day ${i + 1}` : esc(c.title)}</li>`).join('\n')}
          </ol>
        </div>
        <div class="dest__stage">
${s.items.map((c, i) => `          <article class="chap${i ? '' : ' is-active'}" data-video="${c.film}">
            <span class="chap__num">${s.days ? `Day ${pad(i + 1)}` : pad(i + 1)} / ${pad(n)}</span>
            <h2 class="chap__title"><span data-chars>${esc(c.title)}</span><em data-chars>${esc(c.em)}</em></h2>
            <p class="chap__desc">${esc(c.desc)}</p>
            <ul class="chap__tags">${c.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>${c.link ? `\n            <a class="link-u" href="${c.link[1]}">${esc(c.link[0])} →</a>` : ''}
          </article>`).join('\n')}
        </div>
        <div class="dest__bar"><i id="destBar"></i></div>
      </div>
    </section>`;
  },

  grid: (s) => `<section class="why" ${attrs({ letterbox: s.name, ...s }, 'why')}>
      <div class="wrap">
        ${sechead({ ...s, xl: true }, 'sechead--center')}
        <div class="why__grid">
${s.items.map(([t, d], i) => `          <article class="why__item" data-reveal>
            <span class="why__n">${pad(i + 1)}</span>
            <h3>${esc(t)}</h3>
            <p>${esc(d)}</p>
          </article>`).join('\n')}
        </div>
      </div>
    </section>`,

  steps: (s) => `<section class="booking" ${attrs(s, 'booking')} style="--n:${s.items.length}">
      <div class="sticky">
        <div class="wrap booking__wrap">
          <div class="booking__head">
            <span class="label">${esc(s.label)}</span>
            ${h2(s.h)}
            <div class="booking__counter"><span id="stepNum">01</span><i>/${pad(s.items.length)}</i></div>
          </div>
          <div class="steps" id="steps">
${s.items.map(([t, d], i) => `            <article class="step${i ? '' : ' is-active'}">
              <span class="step__n">${pad(i + 1)}</span>
              <div><h3>${esc(t)}</h3>
              <p>${esc(d)}</p></div>
            </article>`).join('\n')}
          </div>
        </div>
      </div>
    </section>`,

  cover: (s) => {
    const col = ([t, items], cls, mark) => `<div class="cover__col ${cls}">
            <h3><i aria-hidden="true">${mark}</i>${esc(t)}</h3>
            <ul>${items.map((x) => `<li data-reveal>${esc(x)}</li>`).join('')}</ul>
          </div>`;
    return `<section class="cover" ${attrs({ letterbox: s.name, ...s }, 'reviews')}>
      <div class="wrap">
        ${sechead(s)}
        <div class="cover__cols">
          ${col(s.a, 'cover__col--a', '✓')}
          ${col(s.b, 'cover__col--b', '+')}
        </div>
        <p class="cover__note" data-reveal>${esc(s.note)}</p>
      </div>
    </section>`;
  },

  faq: (s) => `<section class="faq" ${attrs({ name: 'Questions', ...s }, 'packages')}>
      <div class="wrap packages__wrap">
        <div class="packages__spacer"></div>
        <div class="packages__content">
          ${sechead(s)}
          <div class="faq__list">
${s.items.map(([q, a], i) => `            <details class="faq__item" data-reveal>
              <summary><span>${pad(i + 1)}</span><b>${esc(q)}</b><i aria-hidden="true"></i></summary>
              <div class="faq__a"><p>${esc(a)}</p></div>
            </details>`).join('\n')}
          </div>
        </div>
      </div>
    </section>`,

  tours: (s) => `<section class="packages" ${attrs({ name: 'Tours', ...s }, 'packages')}>
      <div class="wrap packages__wrap">
        <div class="packages__spacer"></div>
        <div class="packages__content">
          ${sechead({ label: '( Tours to discuss )', ...s })}
          <div class="pk-grid">
${s.cards.map((k) => TOURS[k]).map((t) => `            <article class="pk" data-tilt>
              <div class="pk__glare"></div>
              <div class="pk__top"><span class="pk__tag">${esc(t.tag)}</span><span class="pk__dur">${esc(t.dur)}</span></div>
              <h3 class="pk__title">${esc(t.title[0])} <em>${esc(t.title[1])}</em></h3>
              <p class="pk__route">${esc(t.route)}</p>
              <p class="pk__desc">${esc(t.desc)}</p>
              <div class="pk__price"><small>Starting price</small><b>Quote on request</b><span>Per-person price confirmed for your dates, hotel category and group size.</span></div>
              <div class="pk__cta">
                <a href="${t.href}" class="link-u">View itinerary</a>
                <a href="${esc(wa(t.topic))}" target="_blank" rel="noopener" class="btn btn--solid btn--sm"><span>WhatsApp us</span></a>
              </div>
            </article>`).join('\n')}
          </div>
        </div>
      </div>
    </section>`,

  voices: () => REVIEWS.trimEnd(),

  reel: () => REEL_HTML.trimEnd(),

  sheet: (s) => `<section class="sheet" ${attrs({ name: 'The contact sheet', letterbox: 'Every frame', ...s }, 'gallerySheet')}>
      <div class="wrap sheet__head">
        <span class="label">${esc(s.label)}</span>
        ${h2(s.h)}
      </div>
      <div class="sheet__grid" id="sheetGrid">
${REEL.map((f, i) => [...FILMS[f], f, i]).map(([t, place, f, i]) => `        <button class="ft" type="button" data-i="${i}" aria-label="Play film ${pad(i + 1)}: ${esc(t)} — ${esc(place)}">
          <span class="ft__img"><img src="/posters/v${f + 1}.jpg" alt="" loading="lazy" decoding="async" /><video src="/videos/v${f + 1}.mp4" muted loop playsinline preload="none" aria-hidden="true"></video></span>
          <span class="ft__cap"><b>${pad(i + 1)}</b><i>${esc(t)}</i><small>${esc(place)}</small></span>
        </button>`).join('\n')}
      </div>
      <p class="sheet__note" data-reveal>Filmed on real Kashmir roads and valleys. Tap or click any film to watch it.</p>
    </section>`,

  wall: (s) => {
    const reviews = JSON.parse(fs.readFileSync(path.join(root, 'site/reviews.json'), 'utf8'));
    return `<section class="wall" ${attrs({ name: 'All reviews', letterbox: 'In their own words', ...s }, 'reviews')}>
      <div class="wrap">
        <header class="wall__head">
          <div>
            <span class="label">( What our travellers say )</span>
            ${h2(['Every review,', 'as written.'])}
          </div>
          <a class="wall__rate" href="${GOOGLE}" target="_blank" rel="noopener" aria-label="Rated 5.0 out of 5 from ${reviews.length} Google reviews. Open the Google profile">
            <b>5.0</b><span><i aria-hidden="true">★★★★★</i><small>${reviews.length} reviews on Google ↗</small></span>
          </a>
        </header>
        <div class="wall__tools" data-reveal>
          <label class="wall__search"><span class="sr-only">Find a traveller or keyword</span>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>
            <input id="wallQ" type="search" placeholder="Find a traveller or a word: family, Gulmarg, driver…" autocomplete="off" />
          </label>
          <span id="wallCount" role="status" aria-live="polite">All ${reviews.length} reviews</span>
        </div>
        <div class="wall__grid" id="wallGrid">
${reviews.map((r) => `          <a class="rv${r.text ? '' : ' rv--bare'}" href="${GOOGLE}" target="_blank" rel="noopener" data-t="${esc(`${r.name} ${r.text}`.toLowerCase())}">
            <span class="rv__top"><i class="rv__av" aria-hidden="true">${esc([...r.name.trim()][0].toUpperCase())}</i><span><b>${esc(r.name)}</b><small>${esc(r.when)}</small></span></span>
            <span class="rv__stars" role="img" aria-label="${r.stars} out of 5 stars">${'★'.repeat(r.stars)}<i>${'★'.repeat(5 - r.stars)}</i></span>${r.text ? `\n            <q>${esc(r.text)}</q>` : '\n            <span class="rv__none">Star rating, no written review</span>'}
          </a>`).join('\n')}
        </div>
        <div class="wall__more"><button class="btn btn--ghost" id="wallMore" type="button" hidden data-magnetic><span>Show more reviews</span></button></div>
        <p class="wall__note">Google profile snapshot: 24 November 2026. Dates are relative to that day. All ${reviews.length} ratings are listed, including star-only ones. This page does not update automatically.</p>
      </div>
    </section>`;
  },

  office: (s) => `<section class="office" ${attrs({ name: 'Visit us', ...s }, 'booking')}>
      <div class="wrap office__wrap">
        <span class="label">${esc(s.label)}</span>
        ${h2(['Find us', 'in Pattan'])}
        <address class="office__addr" data-reveal>NH1A, Baramulla–Srinagar Road,<br />opposite Industrial Training Institute,<br />Pattan, Jammu &amp; Kashmir 193121</address>
        <ul class="office__links">
          <li data-reveal><small>Call or WhatsApp</small><a href="tel:+917889401739">+91 788 940 1739</a></li>
          <li data-reveal><small>Email</small><a href="mailto:travelqueholidays@gmail.com">travelqueholidays@gmail.com</a></li>
          <li data-reveal><small>Office hours</small><span>Please call before visiting</span></li>
        </ul>
        <div class="office__cta" data-reveal>
          <a class="btn btn--ghost" data-magnetic href="${MAPS}" target="_blank" rel="noopener"><span>Open Google Maps</span>${ARROW}</a>
          <a class="link-u" href="${WA}" target="_blank" rel="noopener">Chat on WhatsApp ↗</a>
        </div>
      </div>
    </section>`,

  legal: (s) => `<section class="legal" data-section="Privacy policy" data-card="legal" data-letterbox="Plainly put">
      <div class="wrap legal__wrap">
        <span class="label">${esc(s.label)}</span>
        <p class="legal__date">Last updated ${esc(s.updated)}</p>
        <ol class="legal__list">
${s.items.map(([h, d], i) => `          <li data-reveal><span>${pad(i + 1)}</span><div><h2>${esc(h)}</h2><p>${esc(d)}</p></div></li>`).join(String.fromCharCode(10))}
        </ol>
      </div>
    </section>`,

  bigline: (s) => `<div class="bigline" data-dir="${s.dir || -1}" aria-hidden="true"><div class="bigline__track">${[...s.words, ...s.words].map((w, i) => `<${i % 2 ? 'em' : 'span'}>${esc(w)}</${i % 2 ? 'em' : 'span'}><i>✦</i>`).join('')}</div></div>`,

  next: (p) => {
    const to = pages.find((x) => x.slug === p.next);
    const name = to ? to.name : 'Kashmir';
    return `<section class="next" data-section="Next chapter" data-video="${to ? to.film : 13}" data-card="next" data-letterbox="${to ? 'Next chapter' : 'Back to the beginning'}">
      <a class="next__link" href="${url(p.next)}" data-name="${esc(name)}">
        <span class="label">${to ? '( Next chapter )' : '( The film starts again )'}</span>
        <span class="next__title"><em data-chars>${esc(name)}</em></span>
        <span class="next__sub">${esc(p.nextSub)}</span>
        <span class="next__go" aria-hidden="true">${ARROW}</span>
      </a>
    </section>`;
  },

  plan: (p) => {
    const t = p.plan.title;
    const long = Math.max(t[0].length, t[1].length) > 12;
    return `<section class="plan" id="plan" data-section="Plan your trip" data-video="${p.film}" data-card="plan" data-letterbox="${esc(t.join(' '))}"${p.type ? ` data-type="${p.type}"` : ''} data-topic="${esc(p.plan.topic)}">
      <div class="wrap">
        <h2 class="plan__title${long ? ' plan__title--sm' : ''}" aria-label="${esc(t.join(' '))}">
          <span class="plan__row"><span data-chars>${esc(t[0])}</span></span>
          <span class="plan__row"><em data-chars>${esc(t[1])}</em></span>
        </h2>
        <p class="plan__lead" data-reveal>Tell us your dates, group and travel style. Request a personalised itinerary and a clear quotation.</p>

        ${PLANNER}

        <div class="plan__alt">
          <a href="tel:+917889401739" class="link-u">Call +91 788 940 1739</a>
          <a href="${esc(wa(p.plan.topic))}" target="_blank" rel="noopener" class="link-u">Chat on WhatsApp ↗</a>
        </div>
      </div>
    </section>`;
  },
};

/* ---------- page ---------- */
function render(p) {
  const canonical = `${ORIGIN}${p.slug === '404' ? '/' : url(p.slug)}`;
  const faqs = p.scenes.filter((s) => s.type === 'faq').flatMap((s) => s.items);
  const ld = [{
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${ORIGIN}/` }, { '@type': 'ListItem', position: 2, name: p.name, item: canonical }],
  }];
  if (faqs.length) ld.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  if (p.kind === 'Tour') ld.push({ '@context': 'https://schema.org', '@type': 'TouristTrip', name: p.name, description: p.desc, url: canonical, provider: { '@type': 'TravelAgency', name: 'Travel Que Holidays', url: `${ORIGIN}/` } });

  const body = [
    scene.hero(p),
    ...p.scenes.map((s) => scene[s.type](s)),
    scene.next(p),
    scene.plan(p),
  ].join('\n\n    ');

  return `<!doctype html>
<!-- GENERATED by scripts/pages.mjs from site/content.mjs. Do not edit by hand. -->
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(p.title)}</title>
  <meta name="description" content="${esc(p.desc)}" />
  <meta name="theme-color" content="#07090c" />${p.noindex ? '\n  <meta name="robots" content="noindex" />' : `\n  <link rel="canonical" href="${canonical}" />`}
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Travel Que Holidays" />
  <meta property="og:title" content="${esc(p.title)}" />
  <meta property="og:description" content="${esc(p.desc)}" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:image" content="${ORIGIN}/${p.noindex ? 'og.jpg' : `og/${p.slug}.jpg`}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:locale" content="en_IN" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:image" content="${ORIGIN}/${p.noindex ? 'og.jpg' : `og/${p.slug}.jpg`}" />
  <link rel="preload" as="image" href="/posters/v${p.film + 1}.jpg" />
  <script type="application/ld+json">${JSON.stringify(ld)}</script>
  ${FONTS}
</head>
<body class="is-loading is-page" data-page="${p.slug === '404' ? 'notfound' : p.slug}">
  ${TOP}<main id="top">
    ${body}
  </main>

  ${BOTTOM}`;
}

for (const p of [...pages, notFound]) {
  const html = render(p);
  const file = p.slug === '404' ? path.join(root, '404.html') : path.join(root, p.slug, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}

fs.writeFileSync(path.join(root, 'public/sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${ORIGIN}/</loc><changefreq>monthly</changefreq><priority>1.0</priority></url>
${pages.map((p) => `  <url><loc>${ORIGIN}${url(p.slug)}</loc><changefreq>monthly</changefreq><priority>${p.kind === 'Travel Que' ? '0.6' : '0.8'}</priority></url>`).join('\n')}
</urlset>
`);
console.log(`pages: generated ${pages.length} pages + 404 + sitemap`);

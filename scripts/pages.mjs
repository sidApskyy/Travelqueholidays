// Generates every page except the home page from site/content.mjs + the shared chrome
// (header, menu, planner form, footer) sliced out of index.html.
// Output: <slug>/index.html, 404.html, public/sitemap.xml. Runs before `dev` and `build`.
//
// These are EDITORIAL pages (ROADMAP Phase 7): real text, tables and FAQs, no WebGL.
// Three layouts so page types do not look alike: guide | tour | plain.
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
const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

const home = fs.readFileSync(path.join(root, 'index.html'), 'utf8').replace(/\r\n/g, '\n');
const slice = (from, to, incl = false) => {
  const a = home.indexOf(from);
  const b = home.indexOf(to, a + from.length);
  if (a < 0 || b < 0) throw new Error(`chrome marker missing in index.html: ${a < 0 ? from : to}`);
  return home.slice(a, incl ? b + to.length : b);
};
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// inline markup allowed in content strings: **bold**, *italic*, [text](/url/)
const md = (s) => esc(s)
  .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, t, u) => `<a href="${u}"${/^https?:/.test(u) ? ' target="_blank" rel="noopener"' : ''}>${t}</a>`)
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/\*([^*]+)\*/g, '<em>$1</em>');
const plain = (s) => String(s).replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*+/g, '');
const pad = (n) => String(n).padStart(2, '0');
const wa = (topic) => `${WA}?text=${encodeURIComponent(`Hello Travel Que Holidays, I would like a quote for ${topic}. Dates: [ ]. Travellers: [ ]. Travelling from: [ ].`)}`;
const url = (slug) => (slug ? `/${slug}/` : '/');
const bySlug = (slug) => pages.find((p) => p.slug === slug);

/* ---------- chrome shared with the home page ---------- */
// fonts + the shared stylesheet, then this page type's own stylesheet; without JS the text is all there
const FONTS = `${slice('<!-- FONTS', '<noscript>').trimEnd()}
  <link rel="stylesheet" href="/src/page.css" />
  <noscript><style>.rv[hidden] { display: block; } .wa-float { opacity: 1; pointer-events: auto; } .readbar { display: none; }</style></noscript>`;
// every page of the site, for the burger menu (the home page keeps its own scene list)
const MENU = [
  ['/', 'Home'],
  ['/kashmir-tour-packages/', 'Tour packages'],
  ['/kashmir-classic-5-nights-6-days/', 'Kashmir Classic'], ['/kashmir-honeymoon/', 'Honeymoon'],
  ['/family-holidays/', 'Family holidays'], ['/group-holidays/', 'Group tours'],
  ['/kashmir-srinagar/', 'Srinagar'], ['/kashmir-gulmarg/', 'Gulmarg'],
  ['/kashmir-pahalgam/', 'Pahalgam'], ['/kashmir-sonamarg/', 'Sonamarg'],
  ['/best-time-to-visit-kashmir/', 'Best time to visit'], ['/kashmir-in-winter/', 'Kashmir in winter'], ['/kashmir-travel-guide/', 'Travel guide'],
  ['/gallery/', 'Gallery'], ['/reviews/', 'Reviews'], ['/about-us/', 'Our story'], ['/contact/', 'Contact'],
].filter(([h]) => h === '/' || bySlug(h.slice(1, -1)));
const menuList = `<ul class="menu__list">
${MENU.map(([h, t], i) => `        <li><a href="${h}"><small>${pad(i + 1)}</small><span>${esc(t)}</span></a></li>`).join('\n')}
        <li><a href="#plan" data-scrollto="#plan"><small>${pad(MENU.length + 1)}</small><span>Plan your trip</span></a></li>
      </ul>`;
const TOP = `<a class="skip" href="#content">Skip to content</a>\n  ${slice('<!-- HEADER -->', '<!-- SIDE PROGRESS -->')
  .replace('<a href="#top" class="logo" data-scrollto="#top"', '<a href="/" class="logo"')
  .replace(/<ul class="menu__list">[\s\S]*?<\/ul>/, menuList)
  .replace(/<button class="sound"[\s\S]*?<\/button>\s*/, '')
  .trimEnd()}`;
const PLANNER = slice('<form class="planner"', '<p class="planner__note" id="planNote" role="status" aria-live="polite"></p>', true).replace(' data-reveal', '');
const BOTTOM = home.slice(home.indexOf('<!-- FOOTER -->')).replace('/src/main.js', '/src/page.js');

/* ---------- media ---------- */
// posters: 480px for phones and small windows, 720px (public/posters/l) for large frames
const srcset = (n) => `/posters/v${n + 1}.jpg 480w, /posters/l/v${n + 1}.jpg 720w`;
const SIZES = { 'film--hero': '(max-width: 820px) 100vw, 42vw', 'film--band': '100vw', 'film--strip': '(max-width: 1320px) 100vw, 1200px', 'film--wide': '(max-width: 1060px) 100vw, 800px' };
const film = (n, cap, cls = '') => `<figure class="film ${cls}">
          <div class="film__frame"><img src="/posters/v${n + 1}.jpg" srcset="${srcset(n)}" sizes="${SIZES[cls] || '(max-width: 1060px) 100vw, 800px'}" alt="${esc(cap || FILMS[n]?.[0] || 'Kashmir')}" loading="lazy" decoding="async" /><video data-src="/videos/v${n + 1}.mp4" muted loop playsinline preload="none" aria-hidden="true"></video></div>${cap ? `\n          <figcaption>${md(cap)}</figcaption>` : ''}
        </figure>`;

/* ---------- content blocks ---------- */
const tourCard = (k) => {
  const t = TOURS[k];
  return `<article class="tcard">
            <div class="tcard__top"><span>${esc(t.tag)}</span><b>${esc(t.dur)}</b></div>
            <h3><a href="${t.href}">${esc(t.title[0])} <em>${esc(t.title[1])}</em></a></h3>
            <p class="tcard__route">${esc(t.route)}</p>
            <p>${esc(t.desc)}</p>
            <div class="tcard__foot"><a class="link-u" href="${t.href}">View the itinerary</a><a class="link-u" href="${esc(wa(t.topic))}" target="_blank" rel="noopener">Ask on WhatsApp ↗</a></div>
          </article>`;
};

const block = (b) => {
  if (typeof b === 'string') return `<p>${md(b)}</p>`;
  if (b.h3) return `<h3>${md(b.h3)}</h3>`;
  if (b.ul) return `<ul class="list">${b.ul.map((x) => `<li>${md(x)}</li>`).join('')}</ul>`;
  if (b.ol) return `<ol class="list list--n">${b.ol.map((x) => `<li>${md(x)}</li>`).join('')}</ol>`;
  if (b.note) return `<aside class="note"><b>${esc(b.label || 'Good to know')}</b><p>${md(b.note)}</p></aside>`;
  if (b.film != null) return film(b.film, b.cap, b.wide ? 'film--wide' : '');
  if (b.quote) return `<blockquote class="pull"><p>“${esc(b.quote[0])}”</p><footer>${esc(b.quote[1])} · <a href="${GOOGLE}" target="_blank" rel="noopener">Google review</a></footer></blockquote>`;
  if (b.cards) return `<div class="cards${b.cards.length % 3 === 0 ? ' cards--3' : ''}">${b.cards.map(([t, d, meta]) => `<article class="card">${meta ? `<small>${esc(meta)}</small>` : ''}<h3>${md(t)}</h3><p>${md(d)}</p></article>`).join('')}</div>`;
  if (b.table) return `<div class="tbl"><table>${b.table.caption ? `<caption>${esc(b.table.caption)}</caption>` : ''}
            <thead><tr>${b.table.head.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead>
            <tbody>${b.table.rows.map((r) => `<tr>${r.map((c, i) => (i ? `<td>${md(c)}</td>` : `<th scope="row">${md(c)}</th>`)).join('')}</tr>`).join('')}</tbody>
          </table></div>${b.table.note ? `<p class="fine">${md(b.table.note)}</p>` : ''}`;
  if (b.days) return `<ol class="days">${b.days.map((d, i) => `
            <li class="day">
              <span class="day__n">Day ${pad(i + 1)}</span>
              <div><h3>${md(d.title)}</h3>
              <p>${md(d.text)}</p>${d.more ? `\n              <p>${md(d.more)}</p>` : ''}${d.tags ? `\n              <ul class="tags">${d.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}</div>
            </li>`).join('')}
          </ol>`;
  if (b.steps) return `<ol class="stepsx">${b.steps.map(([t, d], i) => `<li><span>${pad(i + 1)}</span><div><h3>${md(t)}</h3><p>${md(d)}</p></div></li>`).join('')}</ol>`;
  if (b.cols) return `<div class="cols">${b.cols.map(([t, items], i) => `<div class="cols__c cols__c--${i ? 'b' : 'a'}"><h3><i aria-hidden="true">${i ? '+' : '✓'}</i>${esc(t)}</h3><ul>${items.map((x) => `<li>${md(x)}</li>`).join('')}</ul></div>`).join('')}</div>${b.note2 ? `<p class="fine">${md(b.note2)}</p>` : ''}`;
  if (b.tours) return `<div class="tcards">${b.tours.map(tourCard).join('\n          ')}</div>`;
  if (b.links) return `<ul class="linklist">${b.links.map(([t, h, sub]) => `<li><a href="${h}"><b>${esc(t)}</b>${sub ? `<span>${esc(sub)}</span>` : ''}<i aria-hidden="true">→</i></a></li>`).join('')}</ul>`;
  if (b.office) return `<div class="officex">
          <address>NH1A, Baramulla–Srinagar Road,<br />opposite Industrial Training Institute,<br />Pattan, Jammu &amp; Kashmir 193121</address>
          <ul>
            <li><small>Call or WhatsApp</small><a href="tel:+917889401739">+91 788 940 1739</a></li>
            <li><small>Email</small><a href="mailto:travelqueholidays@gmail.com">travelqueholidays@gmail.com</a></li>
            <li><small>Office hours</small><span>Please call before visiting</span></li>
          </ul>
          <p class="officex__cta"><a class="btn btn--ghost" href="${MAPS}" target="_blank" rel="noopener"><span>Open Google Maps</span>${ARROW}</a><a class="link-u" href="${WA}" target="_blank" rel="noopener">Chat on WhatsApp ↗</a></p>
        </div>`;
  if (b.wall) {
    const reviews = JSON.parse(fs.readFileSync(path.join(root, 'site/reviews.json'), 'utf8'));
    return `<div class="wall">
          <div class="wall__tools">
            <label class="wall__search"><span class="sr-only">Find a traveller or keyword</span>
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>
              <input id="wallQ" type="search" placeholder="Find a traveller or a word: family, Gulmarg, driver…" autocomplete="off" />
            </label>
            <span id="wallCount" role="status" aria-live="polite">All ${reviews.length} reviews</span>
          </div>
          <div class="wall__grid" id="wallGrid">
${reviews.map((r) => `            <a class="rv${r.text ? '' : ' rv--bare'}" href="${GOOGLE}" target="_blank" rel="noopener" data-t="${esc(`${r.name} ${r.text}`.toLowerCase())}">
              <span class="rv__top"><i class="rv__av" aria-hidden="true">${esc([...r.name.trim()][0].toUpperCase())}</i><span><b>${esc(r.name)}</b><small>${esc(r.when)}</small></span></span>
              <span class="rv__stars" role="img" aria-label="${r.stars} out of 5 stars">${'★'.repeat(r.stars)}<i>${'★'.repeat(5 - r.stars)}</i></span>${r.text ? `\n              <q>${esc(r.text)}</q>` : '\n              <span class="rv__none">Star rating, no written review</span>'}
            </a>`).join('\n')}
          </div>
          <div class="wall__more"><button class="btn btn--ghost" id="wallMore" type="button" hidden><span>Show more reviews</span></button></div>
          <p class="wall__note">Google profile snapshot: 24 November 2026. Dates are relative to that day. All ${reviews.length} ratings are listed, including star-only ones. This page does not update automatically.</p>
        </div>`;
  }
  if (b.sheet) return `<div class="sheet__grid" id="sheetGrid">
${REEL.map((f, i) => [...FILMS[f], f, i]).map(([t, place, f, i]) => `          <button class="ft" type="button" data-i="${i}" data-f="${f}" data-t="${esc(t)}" data-p="${esc(place)}" aria-label="Play film ${pad(i + 1)}: ${esc(t)} — ${esc(place)}">
            <span class="ft__img"><img src="/posters/v${f + 1}.jpg" alt="${esc(t)}, ${esc(place)}" loading="lazy" decoding="async" /><video muted loop playsinline preload="none" aria-hidden="true"></video></span>
            <span class="ft__cap"><b>${pad(i + 1)}</b><i>${esc(t)}</i><small>${esc(place)}</small></span>
          </button>`).join('\n')}
        </div>`;
  throw new Error(`unknown block: ${JSON.stringify(b).slice(0, 80)}`);
};

const section = (s, i) => `<section class="sec${s.wide ? ' sec--wide' : ''}" id="${s.id}" data-rise>
        <header class="sec__head"><span class="sec__n">${pad(i + 1)}</span><h2>${md(s.h)}</h2></header>
        ${s.blocks.map(block).join('\n        ')}
      </section>`;

const faqSection = (p, i) => `<section class="sec sec--faq" id="faq" data-rise>
        <header class="sec__head"><span class="sec__n">${pad(i + 1)}</span><h2>${md(p.faqTitle || `${p.name}: questions travellers ask`)}</h2></header>
        <div class="faq__list">
${p.faq.map(([q, a], n) => `          <details class="faq__item"${n ? '' : ' open'}>
            <summary><span>${pad(n + 1)}</span><b>${esc(q)}</b><i aria-hidden="true"></i></summary>
            <div class="faq__a"><p>${md(a)}</p></div>
          </details>`).join('\n')}
        </div>
      </section>`;

/* ---------- page furniture ---------- */
const crumbs = (p) => `<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a><i>/</i>${p.parent ? `<a href="${url(p.parent)}">${esc(bySlug(p.parent)?.name || 'Kashmir')}</a><i>/</i>` : ''}<span aria-current="page">${esc(p.name)}</span></nav>`;
const h1 = (p) => `<h1 class="dh__title">${md(p.h1)}</h1>`;
const ctas = (p) => `<div class="dh__cta">
            <a class="btn btn--solid" href="#plan" data-scrollto="#plan"><span>${esc(p.cta)}</span>${ARROW}</a>
            <a class="link-u" href="${esc(wa(p.plan.topic))}" target="_blank" rel="noopener">or ask on WhatsApp ↗</a>
          </div>`;
const facts = (p) => (p.facts ? `<dl class="facts" data-rise>
${p.facts.map(([k, v]) => `        <div><dt>${esc(k)}</dt><dd>${md(v)}</dd></div>`).join('\n')}
      </dl>` : '');
const toc = (p, secs) => `<nav class="toc" aria-label="On this page">
        <span class="toc__lbl">On this page</span>
        <ol>
${secs.map(([id, t]) => `          <li><a href="#${id}">${esc(t)}</a></li>`).join('\n')}
        </ol>
        <a class="toc__cta" href="#plan" data-scrollto="#plan">${esc(p.cta)} →</a>
      </nav>`;

const hero = {
  guide: (p) => `<header class="dh dh--guide">
      <div class="dh__text">
        ${crumbs(p)}
        <span class="dh__eyebrow">${esc(p.eyebrow)}</span>
        ${h1(p)}
        <p class="dh__lead">${md(p.lead)}</p>
        ${ctas(p)}
      </div>
      ${film(p.film, p.filmCap, 'film--hero')}
    </header>`,
  tour: (p) => `<header class="dh dh--tour">
      <div class="dh__band">${film(p.film, '', 'film--band')}</div>
      <div class="dh__text">
        ${crumbs(p)}
        <span class="dh__eyebrow">${esc(p.eyebrow)}</span>
        ${h1(p)}
        <p class="dh__lead">${md(p.lead)}</p>
      </div>
    </header>`,
  plain: (p) => `<header class="dh dh--plain">
      <div class="dh__text">
        ${crumbs(p)}
        <span class="dh__eyebrow">${esc(p.eyebrow)}</span>
        ${h1(p)}
        <p class="dh__lead">${md(p.lead)}</p>
        ${p.noCta ? '' : ctas(p)}
      </div>${p.film != null && !p.noFilm ? `\n      ${film(p.film, p.filmCap, 'film--strip')}` : ''}
    </header>`,
};

const quoteCard = (p) => `<aside class="qcard" aria-label="Quote for ${esc(p.name)}">
        <span class="qcard__lbl">${esc(p.name)}</span>
        <b class="qcard__price">Quote on request</b>
        <p>Your per-person price is confirmed for your dates, hotel category and group size, in one written quotation.</p>
        <ul>
${(p.card || []).map(([k, v]) => `          <li><span>${esc(k)}</span><b>${esc(v)}</b></li>`).join('\n')}
        </ul>
        <a class="btn btn--solid" href="#plan" data-scrollto="#plan"><span>${esc(p.cta)}</span>${ARROW}</a>
        <a class="qcard__alt" href="${esc(wa(p.plan.topic))}" target="_blank" rel="noopener">WhatsApp +91 788 940 1739 ↗</a>
        <small>No payment is taken on this website. A quote has no obligation.</small>
      </aside>`;

const related = (p) => {
  const list = (p.related || []).map(bySlug).filter(Boolean);
  if (!list.length) return '';
  return `<section class="rel" data-rise>
      <div class="rel__in">
        <h2>Keep planning</h2>
        <div class="rel__grid">
${list.map((r) => `          <a class="rel__card" href="${url(r.slug)}">
            <span class="rel__img"><img src="/posters/v${r.film + 1}.jpg" alt="" loading="lazy" decoding="async" /></span>
            <small>${esc(r.kind === 'Travel Que' ? 'Travel Que' : r.kind)}</small>
            <b>${esc(r.name)}</b>
            <span>${esc(r.teaser || r.desc)}</span>
          </a>`).join('\n')}
        </div>
      </div>
    </section>`;
};

const plan = (p) => `<section class="dplan" id="plan"${p.plan.type ? ` data-type="${p.plan.type}"` : ''} data-topic="${esc(p.plan.topic)}">
      <div class="dplan__in">
        <span class="dh__eyebrow">Free quote · no obligation</span>
        <h2 class="dplan__title">${esc(p.plan.title[0])} <em>${esc(p.plan.title[1])}</em></h2>
        <p class="dplan__lead">Tell us your dates, group and travel style. We reply with a personalised itinerary and one clear written quotation.</p>
        ${PLANNER}
        <div class="plan__alt">
          <a href="tel:+917889401739" class="link-u">Call +91 788 940 1739</a>
          <a href="${esc(wa(p.plan.topic))}" target="_blank" rel="noopener" class="link-u">Chat on WhatsApp ↗</a>
        </div>
      </div>
    </section>`;

/* ---------- page ---------- */
function jsonld(p, canonical) {
  const agency = { '@type': 'TravelAgency', name: 'Travel Que Holidays', url: `${ORIGIN}/`, telephone: '+917889401739' };
  const crumb = [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${ORIGIN}/` }];
  if (p.parent && bySlug(p.parent)) crumb.push({ '@type': 'ListItem', position: 2, name: bySlug(p.parent).name, item: `${ORIGIN}${url(p.parent)}` });
  crumb.push({ '@type': 'ListItem', position: crumb.length + 1, name: p.name, item: canonical });
  const ld = [{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumb }];
  if (p.faq?.length) ld.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: plain(a) } })) });
  if (p.kind === 'Tour') {
    const days = p.sections.flatMap((s) => s.blocks).find((b) => b.days)?.days;
    ld.push({
      '@context': 'https://schema.org', '@type': 'TouristTrip', name: p.name, description: p.desc, url: canonical, provider: agency,
      ...(days ? { itinerary: { '@type': 'ItemList', itemListElement: days.map((d, i) => ({ '@type': 'ListItem', position: i + 1, name: `Day ${i + 1}: ${plain(d.title)}` })) } } : {}),
    });
  }
  if (p.kind === 'Destination') ld.push({ '@context': 'https://schema.org', '@type': 'TouristDestination', name: `${p.name}, Kashmir`, description: p.desc, url: canonical, ...(p.geo ? { geo: { '@type': 'GeoCoordinates', latitude: p.geo[0], longitude: p.geo[1] } } : {}) });
  if (p.kind === 'Guide') ld.push({ '@context': 'https://schema.org', '@type': 'Article', headline: plain(p.h1), description: p.desc, url: canonical, dateModified: p.updatedIso, author: agency, publisher: agency });
  return ld;
}

function render(p) {
  const canonical = `${ORIGIN}${p.slug === '404' ? '/' : url(p.slug)}`;
  const layout = p.layout || 'plain';
  const secs = p.sections.map((s) => [s.id, s.nav || plain(s.h)]);
  if (p.faq?.length) secs.push(['faq', 'Questions']);
  const article = `${p.sections.map(section).join('\n\n      ')}${p.faq?.length ? `\n\n      ${faqSection(p, p.sections.length)}` : ''}${p.updated ? `\n\n      <p class="updated">Facts on this page were last checked on ${esc(p.updated)}. Roads, tickets and access in Kashmir change with weather and official orders; we confirm what applies to your dates when we quote.</p>` : ''}`;

  let body;
  if (layout === 'guide') {
    body = `${hero.guide(p)}
    ${facts(p)}
    <div class="doc doc--guide">
      ${toc(p, secs)}
      <article class="prose" id="content">
      ${article}
      </article>
    </div>`;
  } else if (layout === 'tour') {
    body = `${hero.tour(p)}
    ${facts(p)}
    <div class="doc doc--tour">
      <article class="prose" id="content">
      ${article}
      </article>
      ${quoteCard(p)}
    </div>
    <div class="qbar" aria-label="Get a quote"><span><b>${esc(p.name)}</b><small>Quote on request · free, no obligation</small></span><a class="qbar__wa" href="${esc(wa(p.plan.topic))}" target="_blank" rel="noopener" aria-label="Ask on WhatsApp">WhatsApp</a><a class="btn btn--solid btn--sm" href="#plan" data-scrollto="#plan"><span>Get a quote</span></a></div>`;
  } else {
    body = `${hero.plain(p)}
    ${facts(p)}
    <div class="doc doc--plain">
      <article class="prose" id="content">
      ${article}
      </article>
    </div>`;
  }

  return `<!doctype html>
<!-- GENERATED by scripts/pages.mjs from site/content.mjs. Do not edit by hand. -->
<html lang="en-IN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(p.title)}</title>
  <meta name="description" content="${esc(p.desc)}" />
  <meta name="theme-color" content="#07090c" />${p.noindex ? '\n  <meta name="robots" content="noindex" />' : `\n  <link rel="canonical" href="${canonical}" />`}
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
  <link rel="manifest" href="/manifest.webmanifest" />
  <meta property="og:type" content="${p.kind === 'Guide' ? 'article' : 'website'}" />
  <meta property="og:site_name" content="Travel Que Holidays" />
  <meta property="og:title" content="${esc(p.title)}" />
  <meta property="og:description" content="${esc(p.desc)}" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:image" content="${ORIGIN}/${p.noindex || !fs.existsSync(path.join(root, `public/og/${p.slug}.jpg`)) ? 'og.jpg' : `og/${p.slug}.jpg`}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:locale" content="en_IN" />
  <meta name="twitter:card" content="summary_large_image" />${p.film != null ? `\n  <link rel="preload" as="image" href="/posters/v${p.film + 1}.jpg" imagesrcset="${srcset(p.film)}" imagesizes="${SIZES[`film--${p.layout === 'tour' ? 'band' : p.layout === 'guide' ? 'hero' : 'strip'}`]}" />` : ''}
  <script type="application/ld+json">${JSON.stringify(jsonld(p, canonical))}</script>
  <script>document.documentElement.classList.add('js');try{sessionStorage.removeItem('tq-cut')}catch(e){}</script>
  ${FONTS}
</head>
<body class="is-doc is-page doc-${layout}" data-page="${p.slug === '404' ? 'notfound' : p.slug}">
  <div class="readbar" aria-hidden="true"><i id="readBar"></i></div>
  ${TOP}

  <main id="top">
    ${body}

    ${related(p)}

    ${plan(p)}
  </main>

  ${BOTTOM}`;
}

for (const p of [...pages, notFound]) {
  // search snippets: Google cuts titles at ~60 and descriptions at ~160 characters
  if (!p.noindex && (p.title.length > 62 || p.desc.length > 160)) console.warn(`pages: ${p.slug} title ${p.title.length} / description ${p.desc.length} characters (keep ≤ 60 / ≤ 160)`);
  const html = render(p);
  const file = p.slug === '404' ? path.join(root, '404.html') : path.join(root, p.slug, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}

fs.writeFileSync(path.join(root, 'public/sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${ORIGIN}/</loc><changefreq>monthly</changefreq><priority>1.0</priority></url>
${pages.map((p) => `  <url><loc>${ORIGIN}${url(p.slug)}</loc><changefreq>monthly</changefreq><priority>${p.kind === 'Travel Que' ? '0.5' : p.kind === 'Tour' ? '0.9' : '0.8'}</priority></url>`).join('\n')}
</urlset>
`);

// word counts keep the content honest: thin pages do not rank (see site/SEO.md)
const words = (p) => JSON.stringify([p.lead, p.sections, p.faq]).replace(/"[a-z0-9]+":/gi, ' ').split(/[\s",\[\]{}]+/).filter((w) => /[a-z]/i.test(w)).length;
console.log(`pages: generated ${pages.length} pages + 404 + sitemap`);
if (process.argv.includes('--words')) for (const p of pages) console.log(String(words(p)).padStart(6), p.slug);

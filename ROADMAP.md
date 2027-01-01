# Travel Que Holidays — Roadmap to an award-level site

Read `AGENTS.md` first (stack, rules, client facts). This file is the plan and the
handover: any agent can continue by doing the first phase that is not marked DONE.
Update the status lines as you go.

## Vision (do not drift from this)

One film, many reels. The whole site is a single continuous piece of cinema:
a fixed WebGL stage plays Kashmir films behind the content, one portrait "film card"
travels through 3D between scenes, the scroll is one day (first light -> night),
and moving between pages is a film cut (curtain), never a white flash.
Every page — not only the home page — is built from the same scenes and the same engine.

Rules of taste
- Slow, confident motion: `expo.out` / `expo.inOut`, 1.2–1.6 s, masked text rising from below.
- One idea per screen. Giant light sans + gold italic serif. No stock icons, no cards-with-shadows look.
- Honest copy: only facts from travelqueholidays.com. No invented prices, hotels, guarantees or team bios.
  Prices are always "Quote on request". Reviews are verbatim excerpts (typos included).
- The owner is Ishfaq — use his name when copy refers to the person behind Travel Que.
- Everything works without WebGL (`/?nogl`), without JS (noscript), with reduced motion, and on a 390 px phone.

## Architecture

- `index.html` — home page, hand-written. It is also the SOURCE OF THE SHARED CHROME
  (loader, curtain, header, menu, progress rail, footer, reviews block, planner form).
- `site/content.mjs` — all sub-page content as data (one object per page, a list of scenes).
- `site/reviews.json` — the 157 Google review excerpts (snapshot 24 Nov 2026).
- `scripts/pages.mjs` — generator: content + chrome sliced from `index.html` -> `<slug>/index.html`,
  `404.html`, `public/sitemap.xml`. Runs automatically (`predev`, `prebuild`) or `npm run pages`.
  NEVER edit a generated `<slug>/index.html`; edit `site/content.mjs` or the generator.
- `vite.config.js` — multi-page build; inputs come from `site/content.mjs`.
- `src/main.js` — the ONE engine for every page. It is DOM-driven: a builder runs only if its
  scene exists on the page.
  - Card pose: each `main > section` has `data-card="<STATES key>"` (pinned hero also
    `data-card-from`). The card blends from the previous section's pose to this one.
  - Film: `data-video="<0-15>"`. Letterbox bars: `data-letterbox="Title"`.
  - Lit paragraph: `.manifesto [data-words]`, gold words via `data-keys="word,word"`.
  - Pinned chapters: `.dest` with N `.chap` (height = N x 100vh). Pinned steps: `.booking` with N `.step`.
- `src/modules.js` — scenes that only exist on sub-pages: FAQ accordion, review wall,
  next-chapter link, page-to-page curtain navigation.
- Page-to-page: internal links raise the curtain ("Now travelling to …"), then navigate.
  The next page starts under the curtain (`html.is-arriving`, set by an inline head script
  from `sessionStorage['tq-cut']`) and lifts it instead of replaying the preloader.

Scene kit available to `site/content.mjs` (type -> markup/engine):
`hero`, `story` (lit paragraph), `chapters` (pinned, one film each), `grid` (3 numbered points),
`steps` (pinned counter), `cover` (two checklists), `faq`, `tours` (package cards),
`voices` (review spotlight), `wall` (all reviews + search), `office`, `bigline`, `next`, `plan`.

## Phases

### Phase 1 — Engine goes multi-page — STATUS: see bottom
1. `main.js` DOM-driven (card defs, letterbox, key words, N chapters, N steps, guards).
2. Generator + `vite.config.js` + npm scripts.
3. Curtain navigation between pages, arrival under curtain, `/#section` deep links.

### Phase 2 — The eleven pages
Destinations: `/kashmir-srinagar/`, `/kashmir-gulmarg/`, `/kashmir-pahalgam/`, `/kashmir-sonamarg/`
Tours: `/kashmir-classic-5-nights-6-days/`, `/kashmir-honeymoon/`, `/family-holidays/`, `/group-holidays/`
Company: `/reviews/`, `/about-us/`, `/contact/` (+ `404.html`)
Each page = hero -> story -> pinned chapters (its own films) -> supporting scenes -> next chapter -> plan.
Each page ends by handing over to the next one (`next` scene), so the site reads as a loop.

### Phase 3 — Home page flaws
- All links that left for the old WordPress pages now stay inside the site.
- Menu: scenes + pages. Footer: internal links, About/Reviews/Contact added.
- Copy tightened (duplicated lines, awkward "holiday collection" sentence).
- Dev harness moved out of `public/` (it was being deployed).

### Phase 4 — QA (repeat after every change)
- `npm run build` must pass with no warnings about missing inputs.
- Browser, 1440x900 and 390x800 (harness: `/_preview.html?w=390&h=800&p=/kashmir-gulmarg/`):
  every page top to bottom; no overlapping text, no black card, no console errors.
- `/?nogl`, reduced motion, keyboard only (Tab through menu, FAQ, planner), no-JS.
- Curtain navigation: home -> destination -> next chapter -> back button (bfcache) -> menu.

### Phase 5 — Polish backlog (ordered; each item is independent)
1. Per-page OG images (`public/og/<slug>.jpg`, 1200x630 from the page's hero poster via ffmpeg-static).
2. Journey map on the Kashmir Classic page (reuse `src/journey.js`; needs the `.journey` markup from index.html).
3. Honeymoon page: its own route (`DAYS` variant) on the map.
4. Real photographs of the office/team once the owner supplies them (About page `office` scene).
5. Self-host the two fonts (woff2 in `public/fonts`, `font-display: swap`) to drop the Google Fonts request.
6. Enquiry form backend (currently WhatsApp deep link only) — needs the owner's choice of service.
7. Ladakh pages when the owner provides itineraries (do not invent them).
8. Lighthouse pass: target 90+ performance on mobile; check video bitrate, poster sizes, unused CSS.

### Phase 6 — Deep audit backlog (from the full-site flaw review)
DONE this round:
- `/gallery/` page: old site's Gallery content reimagined — hero, story, the pinned 16-film reel,
  a "contact sheet" of all 16 films (hover preview on desktop, swipe strip on phones, click opens a
  lightbox player with prev/next + keyboard). Linked from header nav, burger menu, footer, reviews
  `next` chain (reviews → gallery → about → contact). `FILMS` titles moved to `src/films.js` (shared
  by main.js reel + generator sheet).
- Header redesigned: hairline minimal bar, small-caps links with gold underline draw, glass dropdowns
  with poster thumbnails + staggered reveal + hover-intent delay, current page in gold, solid blurred
  background once scrolled (`is-solid`), burger hidden ≥1241px (nav covers all pages).
- Phone fixes: "Kashmir Honeymoon" card title no longer clips; header gets solid bg over content;
  WhatsApp float shrinks and hides during plan/footer; booking steps more legible; Why-scene bg dimmed;
  hero eyebrow wraps cleanly; stat labels 10px; destination tabs scroll horizontally; field labels 11px;
  "LAND SXR" journey label no longer wraps; manifesto signature wraps on phones.
- Menu a11y: `role="dialog" aria-modal`, focus trap already existed; `inert` on main/footer/float/HUD
  while open.

DONE round 2:
- Phone choreography (`phone()` = stage vw < 820 in main.js): manifesto/packages/booking/gallery sheet
  use `away()` (card fades out, background film dimmed so text reads); chapters use `frame()` — a wide
  rounded film window measured from the DOM between `.dest__index` and the tallest `.chap` text.
- Spotlight reviews: only complete, verbatim sentences (Sarvjeet/Ishfaq, Ponkoushik, Kunal, Bebo,
  Saketh, Indranil). The Google snapshot itself truncates many reviews — never complete them by hand.
- Hero stat "10+ Groups welcome" → "62 Travellers in one group" (from Arun Kmp's review); all hero
  `data-count` values animate; real numbers in HTML for no-JS.
- Header dropdowns: ArrowUp/Down roam links, Escape returns focus. 9px text removed (min 10px labels).
- Preloader: 1.8s on first visit, 0.7s after (`localStorage tq-seen`).
- Per-page OG images `public/og/<slug>.jpg` (render: `scripts/_og.py`, see header of that file).
- Fonts self-hosted: `public/fonts/*.woff2` + `src/fonts.css` (@import in style.css); generator's FONTS
  slice now starts at `<!-- FONTS` in index.html.
- JS split: `three` (466 kB), `motion` (gsap+lenis), app `main` (60 kB), `journey` lazy (home only).
- `/privacy/` page (scene type `legal`, STATES.legal), linked in footer bottom. OWNER MUST REVIEW the
  wording before launch — it describes WhatsApp/phone/email handling and the two browser flags.
- Company-page hero eyebrow shows the page name instead of the repeated "Travel Que".

DONE round 3 (new films):
- 8 new clean films v17–v24 from the owner's batch (2 more were skipped: burned-in "This is not Italy…"
  text and a creator watermark; 1 was a duplicate of v23's second half). Captioned v3/v9 retired from
  every scene, the reel and the gallery. Placements: Srinagar & Honeymoon Dal Lake chapters + Classic
  departure → Boulevard (v19, replaces the Pampore saffron film shown as "Srinagar"); Honeymoon Gulmarg +
  Family grid + home Reviews → Drung couple/family (v20); Gulmarg "Season" → winter-to-summer (v23);
  Gulmarg activities + Group Gulmarg → ski slopes (v21); Classic Day 2, Group grid, offices, Srinagar
  steps → winter drive (v22); home "Why" + quote checklist → waterfall (v18); Pahalgam pace → rapids
  (v17); Gulmarg FAQ → fresh powder (v24). Reel: 22 films, ~20vh each.
- Gallery copy no longer claims every film is "ours / no stock footage" (unverified).

OPEN (needs owner material or is larger work):
- Source videos have captions burned in ("Aharbal Waterfall…", "A ROADTRIP in KASHMIR WINTERS") —
  needs clean re-encodes from the owner; biggest visual upgrade available.
- "Starting price — Quote on request" contradiction: needs real "from ₹" figures from the owner.
- Ladakh is promised in copy/nav but has no page — needs itineraries from the owner.
- Team/office/vehicle photos, hotel examples, sample inclusions — need assets from the owner.
- Terms / cancellation page — needs the owner's actual terms.
- Planner has no name field (WhatsApp shows the number anyway); adding one means reworking the
  planner grid borders (`.field:nth-child` rules).
- Home page is ~26 screens on a phone — consider shorter pinned scenes on mobile.
- 16 posters (1.1MB) load for the reel on every page; videos 40MB total — lighter mobile encodes.
- Analytics (owner's choice); hosting config for 404/caching/old-WordPress redirects (owner's host).
- Real-device checks: iOS Safari autoplay, mid-range Android (19 backdrop-filter elements).
- Owner to confirm rights for the Dec 2026 clips (some look like reposted Instagram reels), and the
  locations of v17 (river), v18 (waterfall), v22 (winter road) — labelled generically until confirmed.
- Journal follow-ups (optional): drag-to-flip + arrow keys, a soft page-turn sound when sound is on,
  richer diorama art once the owner reacts to the first version.

DONE round 4 (the journal + per-page signatures):
- "The Travel Que Journal" BUILT (src/journal.js + .journal CSS): the home packages grid is replaced by
  a CSS-3D pop-up book — 6 leaves, 5 scroll-driven page turns (cover → Classic → Honeymoon → Family →
  Group → colophon), paper-cut SVG dioramas that rise on each landed left page, animated waterfall /
  lake mist / snowfall / gondola inside the scenes, a polaroid of the spread's own film on each text
  page, and the shared background film + sound follow the spread via stage.setVideo. Menu "Packages"
  became "The journal" (#journal, scene 05 — letterbox numbers unchanged). Phones: same book flips
  upward as a notepad (rotateX, one card at a time). Covered faces get visibility:hidden + inert so
  hidden pages leave paint order, hit-testing and tab order. Fallbacks: reduced-motion / no-JS keep
  the original .pk grid (body.journal-on gates it); no-WebGL works (pure DOM/CSS). Scroll-only for
  now — drag/keys not built. Visual check by eye still needed (QA verified geometry, transforms,
  clicks, counter, fallbacks — screenshots could not be reviewed by the agent).
- Per-page transitions ("cuts"): every destination now has its own curtain transition, cover+reveal
  paired — CUTS map + cutCover/cutReveal in src/modules.js; stored as JSON in sessionStorage tq-cut;
  home scene jumps use data-cut on each section (manifesto ink, dest wipe, journey route, reel
  develop, journal fold, reviews type, why gold, booking swing, plan fade). Variants: slide, wipe,
  iris, develop, fold, swing, ink, fade + snow (whiteout+flakes), gold (sweep), route (gold line),
  type (name scramble).
- Per-page motion signatures: body[data-page] drives (a) a hero-title intro variant per page
  (HERO_IN in main.js: drop/slide/blur/pop/slam/grow/develop/wipe/ink/fade), (b) a subtle hero-end
  card pose offset (HERO_END_TW), (c) a colour grade tinting only the film+card via body::after
  (--grade per data-page; UI stays crisp). Generated pages emit data-page from the slug.

## PHASE 7 — Editorial redesign of every page except home (owner request, 29 Dec 2026)

Owner's brief: "content is too little and every page feels the same. Keep the animation on the HOME
page. Other pages: minimal animation, good content, written for SEO with researched keywords.
Redesign every page except home."

THIS SUPERSEDES the "Vision" line that says every page uses the same engine. New rule:
- HOME (`index.html` + `src/main.js`) = the cinematic film. Do not touch its design.
- EVERY OTHER PAGE = a calm editorial page: real text, tables, FAQs, one or two inline film
  windows, fade-in-once reveals. No WebGL, no pinned scroll scenes, no flying card, no preloader.

How it is built
- `site/content.mjs` re-exports pages from `site/pages-dest.mjs`, `site/pages-tours.mjs`,
  `site/pages-company.mjs`, `site/pages-guides.mjs` (block-based content, see the header of pages-dest.mjs).
- `scripts/pages.mjs` renders three layouts so page types do not look alike:
  `guide` (destinations: split hero + facts strip + sticky table of contents),
  `tour` (wide film band hero + sticky quote card + day timeline),
  `plain` (company pages: centred hero, single column).
- `src/page.js` (no three.js, no gsap) + `src/page.css` = the whole runtime for these pages.
  Header/menu/footer/planner markup is still sliced from `index.html`, styled by `src/style.css`.
- Keyword map, on-page rules and the verified fact sheet: `site/SEO.md`. Read it before writing copy.

Phases (do the first one not marked DONE; update this list as you go)
- 7.0 Research: keyword map + fact sheet -> `site/SEO.md`.                          STATUS: DONE
- 7.1 Editorial engine: generator layouts, `src/page.js`, `src/page.css`.           STATUS: DONE
- 7.2 Destination guides rewritten (Srinagar, Gulmarg, Pahalgam, Sonamarg).         STATUS: DONE (1,200–1,500 words each)
- 7.3 Tour pages rewritten (Classic, Honeymoon, Family, Group).                     STATUS: DONE (900–1,400 words each)
- 7.4 Company pages (About, Contact, Reviews, Gallery, Privacy, 404).               STATUS: DONE
- 7.5 New search pages: `/best-time-to-visit-kashmir/`, `/kashmir-tour-packages/`,
      `/kashmir-travel-guide/`. Add each to the header nav, footer and `MENU`.      STATUS: DONE (all three live, in nav/footer/menu)
- 7.6 Technical SEO: titles/descriptions per SEO.md, JSON-LD (FAQPage, TouristTrip,
      TouristDestination, BreadcrumbList, TravelAgency), sitemap, redirects for the old
      WordPress URLs in `render.yaml`, home page title/H1 check.                    STATUS: DONE (OG images for all pages incl. the new guides; home title/description now target "kashmir tour packages")
- 7.7 QA: build; every page at 1440 and 390 wide; no horizontal scroll; no-JS;
      keyboard; word counts (target 900+ on destination/tour pages).                STATUS: DONE — build, 17 pages at 1440/390, no-JS, keyboard tab order (skip link first, visible focus ring everywhere). Real devices still open (Phase 8)
- 7.8 Clean-up (optional): remove sub-page-only code from `src/main.js`/`modules.js`
      (buildNext, HERO_IN variants, CUTS for pages) now that sub-pages do not load it. STATUS: DONE — buildFaq/buildWall/buildNext/buildGallery, HERO_IN, HERO_END_TW and the per-page colour grade removed (home JS 78.6 → 71.5 kB)

Needs the owner (blocks the best SEO results)
- Real "from ₹" prices per tour (enables `/kashmir-trip-cost/` and price-rich results).
- Hotel/houseboat names or categories actually used; vehicle types; what is always included.
- Registration/licence details (J&K Tourism registration, GST) if any — strong trust signals.
- Team and office photographs; Ishfaq's short story (years in the trade, where he is from).
- Google Search Console access after deploy, to see which phrases actually bring visitors.

Phase 7 follow-ups (next agent, in this order)
1. Owner review of every factual claim on the new pages (distances, gondola, taxi rules, closures) — he lives there.
2. Add real prices / hotel categories / registration details when the owner sends them, then build `/kashmir-trip-cost/`.
3. OG images for kashmir-tour-packages, best-time-to-visit-kashmir, kashmir-travel-guide.
4. Month pages if Search Console shows demand: `/kashmir-in-december/`, `/kashmir-in-april/` (data already in SEO.md).
5. Phase 7.8 clean-up of dead sub-page code in main.js/modules.js (buildNext, buildFaq, buildWall, buildGallery, HERO_IN variants).
6. After deploy: submit `/sitemap.xml` in Google Search Console; re-check the fact sheet every season.

## PHASE 8 — The "10/10" audit (2 Jan 2027)

Full-site audit (29 items) done after Phase 7. Status of each group:

DONE (no owner input needed)
- Speed: header dropdown thumbnails load on first use of the nav (`armNavThumbs` in src/media.js) —
  inner pages dropped from ~913 kB to ~150 kB on phones. Light 480px film encodes in `public/videos/m/`
  (18 MB for all 24, vs 60 MB) chosen by `LITE` in src/media.js (small screens, data saver, 2G/3G).
  720px stills in `public/posters/l/` used via srcset for hero/band/wide film windows.
  Cache-Control + security headers in render.yaml.
- Search: every title ≤ 60 and description ≤ 160 characters (the generator now warns). Home JSON-LD gains
  hasMap, sameAs and all four tours. OG images for every page (`scripts/_og-pages.mjs` + `_og.py`).
  apple-touch-icon, icon-192/512 and manifest.webmanifest.
- New page `/kashmir-in-winter/` (targets "kashmir in december/january/february", ~1,200 words), in the
  Guide dropdown, burger menu, footer and MENU.
- Enquiries: optional name field in the planner (all pages; "Name: …" line in the WhatsApp message;
  privacy text updated). Sticky quote bar on tour pages below 1060px (hides at the hero and the planner).
- Design: inner-page labels are at least 12px; wide tables fade their edge and show a swipe hint.
  Home on phones is ~26 screens instead of ~29 (shorter pinned scenes ≤820px; journal 0.66 units/turn).
- Code: dead sub-page code removed from main.js/modules.js/style.css (Phase 7.8).

OPEN — needs the owner
1. Real "from ₹" prices per tour → then build `/kashmir-trip-cost/` (high search demand).
2. Photos of Ishfaq, the team, the office and vehicles → About page + home "Why" scene.
3. J&K Tourism registration / GST number if held → footer + About + TravelAgency JSON-LD.
4. Hotel / houseboat categories actually used → tour pages "Stay style".
5. Terms & cancellation conditions → `/terms/` page (linked from the planner and footer).
6. Confirm video rights and the locations of v17, v18, v22; review every fact on the guide pages.
7. Office hours and map pin (exact coordinates) → JSON-LD openingHours/geo.
8. Ladakh, Vaishno Devi, Doodhpathri itineraries if he wants those pages back.

OPEN — after launch
9. Google Search Console (submit /sitemap.xml) and an analytics tool of the owner's choice.
10. Point the Google Business Profile website link at the new pages.
11. Real-device checks: iPhone Safari (autoplay, fixed quote bar) and a mid-range Android.
12. Optional: a real enquiry form (needs a form service) alongside WhatsApp.
13. Refresh site/reviews.json from Google every few months (dates are relative to 24 Nov 2026).

## Continuation prompt (paste to the next agent)

"Read AGENTS.md and ROADMAP.md in E:\travelling. Start with "PHASE 8" (open items), then "PHASE 7" and site/SEO.md. Continue from the first item not marked DONE.
Keep the vision and rules of taste. Content only from site/content.mjs facts. After each change run
`npm run build` and check the page in the browser at 1440x900 and 390x800. Update ROADMAP.md status."

## Status log
- Phase 1: DONE — engine is DOM-driven, generator + multi-page build, curtain navigation, deep links.
- Phase 2: DONE — 11 pages + 404 live. Scene kit: hero, story, chapters, grid, steps, cover, faq, tours, voices, wall, office, next, plan.
- Phase 3: DONE — internal links, menu pages block, footer company links, copy fixes, harness out of public/.
- Phase 4: DONE once (see checks below). Repeat after every change.
  Verified: build passes; home page poses/HUD/letterbox unchanged with no console errors; every sub-page at
  1440x900 and 390x800 has no clipped titles, no horizontal scroll, hero stats inside the fold; curtain cut
  between pages; `/#gallery` deep link; `?nogl` fallback on a sub-page; FAQ, review search, menu.
  NOT yet verified by hand: real phone (iOS Safari video autoplay), keyboard-only pass on sub-pages,
  no-JS rendering of sub-pages, reduced-motion on sub-pages, back/forward cache after a curtain cut.
- Phase 5: TODO — start at item 1.
- Phase 6: IN PROGRESS — rounds 1+2 DONE (see above); remaining items wait on the owner or real devices;
  phone-visible bugs fixed; content/asset items wait on the owner.

## Known gaps (honest list)
- All pages share `/og.jpg` (Phase 5.1).
- The Kashmir Classic page describes the route in chapters; the animated map lives only on the home page (Phase 5.2).
- JS bundle is ~664 kB (190 kB gzip), mostly three.js; acceptable, but code-splitting journey/sound is a possible win.
- Review "x months ago" dates are relative to the 24 Nov 2026 snapshot; refresh `site/reviews.json` when the owner asks.
- The enquiry path is WhatsApp/phone only; there is no form backend (Phase 5.6).

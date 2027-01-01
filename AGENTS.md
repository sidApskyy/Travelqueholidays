# Travel Que Holidays — Cinematic one-scroll site

Stack: Vite 5 + Three.js (WebGL card/background/snow shaders) + GSAP ScrollTrigger + Lenis.

- Dev server: `npm run dev` (http://localhost:5173)
- Production build: `npm run build` -> `dist/` (static, deploy anywhere)
- Preview build: `npm run preview`

Structure
- `index.html` — HOME page, hand-written (sourced from travelqueholidays.com). Also the source of the shared chrome for every other page.
- `src/main.js` — preloader, Lenis, scroll choreography (card STATES per section), UI interactions
- `src/scene.js` — Three.js stage: video textures, shader transitions, 3D card, snow
- `src/shaders.js` — GLSL
- `public/videos/v1..v24.mp4` — web encodes (720x1280, ≤12s loops, no audio). Section film = `data-video` index (0-based). Titles in `FILMS` (src/films.js); reel + gallery order = `REEL` there (v3 and v9 have burned-in captions and are excluded — don't use indices 2/8 in scenes). v17–v24 come from the owner's Dec 2026 WhatsApp batch via `scripts/_newfilms.sh` (cut points + grade documented there). Adding a film: encode, add FILMS + FILM_MIX (sound.js) entries, place it in REEL.
- `source-videos/` — untouched originals (gitignored, not deployed). Re-encode: ffmpeg-static, `-t 12 -an -vf scale='min(720,iw)':-2 -crf 27 -maxrate 1300k -g 60 -movflags +faststart`; poster = frame at 0.4s → `public/posters/vN.jpg` (480w).
- `src/reviews.js` — Reviews spotlight (word-masked quotes, autoplay playlist, swipe/keys, rating count-up). Quotes live in index.html `.voice` figures.
- `src/journey.js` — route map: real lat/lon projected by `geo()` (lon 74.15–75.60, lat 33.70–34.45 → 1000×520), roads/rivers/pins generated in JS, car drives the published 6-day Kashmir Classic (`DAYS`, from travelqueholidays.com). Out-and-back days dwell at the turnaround.
- `src/journal.js` — "The Travel Que Journal": CSS-3D pop-up book replacing the home packages grid (only on home; reduced-motion/no-JS keep `.pk` cards). Photographic spreads: left pages are real film stills (`/posters/l/vN.jpg`, eager-loaded — `loading=lazy` never fires inside the 3D faces), right pages text + taped `.jvid` polaroid. Scroll drives leaf `rotateY` (desktop) / `rotateX` (phones); `--shade`/`--f`/`--open` per leaf drive `.jshade` (turn darkening), `.jglint` (sweeping highlight), `.jcast` (shadow pooled on the book) and the photo settle. `.journal__snow`/`.journal__mist` toggle per spread via `is-snow`/`is-mist` on `.journal__stage`. Covered faces get `visibility:hidden` + `inert` each frame — keep that in sync when editing. Stage opacity = `setStageOp()` = max(enter ScrollTrigger on `.journal__stage`, pin progress in `drive()`); `.book` uses `--settle`/`--bs` vars; `.journal__chap` shows the chapter name.
- Page signatures: `body[data-page]` (slug) drives the hero intro variant (`HERO_IN`), hero-end card offsets (`HERO_END_TW`) and colour grade (`--grade` → `body::after`, tints film+card only). Page-to-page curtain cuts: `CUTS` map + `cutCover`/`cutReveal` in modules.js; `tq-cut` stores `{n,c}` JSON; home scene jumps read `data-cut` on sections.
- Time of day: page progress → `stage.setDaylight(t)` (keyframes `Stage.DAY` in scene.js; post shader uTint/uSat/uLeakCol/uNight) + rail clock `#progTime`.
- `src/sound.js` — generated soundscape (off by default): wind/water/lake/birds mix per film (`FILM_MIX`, indexed like the videos), engine follows the car via `onSpeed`, birds fade at night. Dev: `__sound.levels()`.
- `src/fallback.js` — no-WebGL stage (same API, plain <video>). Force it in dev with `/?nogl`.

Notes
- Scene order: Hero → Story → Destinations → Route → Gallery → Packages (incl. "your pace" strip) → Reviews → Why → Booking → Plan (~25 screens). Each section background film is used once. Scene/menu numbers = index among `main > section[data-section]`; letterbox numbers are computed, menu numbers in index.html must match.
- Scrolling must NOT blur the picture (owner dislikes it): post `uVel` is pinned to 0 and the card's RGB shift ignores velocity. Do not bring back speed streaks.
- Shader values derived from scroll velocity must be normalised (pixels -> 0..1) or the card goes black.
- The 3D card pose is a pure function of scroll (`buildCardTimeline` in main.js blends `STATES` per section in a ticker). Do not animate `stage.card` with competing scrubbed tweens; they desync on jumps. Card defs are read from the DOM: `<section data-card="STATES key">` (pinned opener also `data-card-from`). New section = add the attribute (and a STATES entry if it needs a new pose).
- Everything WebGL renders into a render target, then `postFrag` (bloom, chromatic fringe, speed streak, grade, light leak) draws to screen.
- Videos are lazy: `stage.ensure(i)` loads on demand (sections prefetch ~1.5 screens ahead); until a video has decoded a frame, `stage.tex(i)` returns its poster, so no black textures. Don't reintroduce preloading all films.
- `vw()/vh()` in main.js come from the stage (canvas is 100lvh), so mobile address bars don't move the card.
- `reduced` (prefers-reduced-motion) disables smooth wheel, velocity FX, kicks, marquee drift, badge spin.
- `stage.reel` ({alpha, pos}) drives the 16-film curved gallery (focused ±1 films play); `stage.setVideo(i)` cross-dissolves the shared film (3 rotating transition modes).
- Anchor/menu links use `travelTo()` (curtain cut + instant jump), not long smooth scrolls.
- In dev, `window.__stage` and `window.__lenis` are exposed for debugging.
- Browser testing: `/_preview.html?w=390&h=800&p=/kashmir-gulmarg/` (dev only, project root, not deployed) loads a page in an iframe sized 1440x900 (or 390x800) to check desktop/phone layouts in a narrow preview tab; block wheel events in the harness, since real mouse input over the tab scrolls the page.
- Headless Playwright + `--use-angle=swiftshader` renders the WebGL stage at ~1fps, so gsap animations (curtain cuts, reveals) finish in 1–2 frames and look "instant/broken" in probes. QA scripts live in `E:\qa\*.mjs`; for animation/cut checks use `http://localhost:5173/?nogl` (fallback stage, ~8fps) or a real GPU browser. Do not "fix" cuts that only fail under swiftshader.
- Journey map (src/journey.js): camera rig = cover-fit `viewBox` dolly + CSS `rotateX` tilt on the svg; labels are HTML projected per-frame to stay upright (`project()`). Each day has a mini day/night cycle (`nightTarget`/`sunT`/`sleepTown`), dotted `journey__plan` for today's leg, `journeyFlow` light pulses masked to the travelled trail (`trailMask`), town glows at night, headlight beam tied to speed. Day counter = `.dr` digit reels inside `#jNum` (rolled via yPercent). Never set `.jlabel` left/top — positions come from `project()`.

Editorial pages — READ THIS FIRST for anything that is not the home page (ROADMAP "PHASE 7")
- Only the HOME page is the cinematic WebGL film (`index.html` + `src/main.js`). Every other page is a calm editorial page: real text, tables, FAQ, inline film windows, fade-in-once. The owner asked for this (minimal animation + rich SEO content off-home). Do not bring pinned scenes, the 3D card or the preloader back to sub-pages.
- Runtime for those pages: `src/page.js` (≈9 kB, no three.js/gsap/lenis) + `src/page.css` on top of `src/style.css` (chrome). Body class `is-doc doc-guide|doc-tour|doc-plain`.
- Content: `site/content.mjs` → `site/pages-dest.mjs`, `pages-tours.mjs`, `pages-guides.mjs`, `pages-company.mjs`. Block format is documented at the top of `pages-dest.mjs`. Generator: `scripts/pages.mjs` (`node scripts/pages.mjs --words` prints word counts).
- SEO: keyword map, on-page rules and the verified fact sheet live in `site/SEO.md`. One primary phrase per page. Never invent prices, hotels, licences, guarantees or company practices ("we always…") — the old site deliberately hedges ("confirmed in your quotation"); keep that voice.
- Review quotes (`{ quote: [...] }`) must be complete sentences copied verbatim from `site/reviews.json`.
- New page = add to the right pages-*.mjs, to `MENU` in scripts/pages.mjs, to the header `.nav`, burger `.menu__pages` and footer in index.html, and to `NAMES` in src/modules.js.
- Screenshots for QA: `node E:qashot.mjs <slug,slug> 1440x900,390x800 top` and `node E:qaslice.mjs <slug> 390x800 "0,#section-id"` (needs `npm run dev`); view the PNGs in `E:qashots`.
- `render.yaml` carries redirects from the old WordPress URLs; they apply only when the Render service is created from the Blueprint.
- Media (`src/media.js`): `vsrc(n)` picks `/videos/m/vN.mp4` (480px light encode) when `LITE` (small screen, data saver, slow network), else `/videos/vN.mp4`. New film = also encode the light copy and a 720px still:
  `ffmpeg -i public/videos/vN.mp4 -an -vf scale=480:-2 -c:v libx264 -preset slow -crf 30 -maxrate 650k -bufsize 1300k -g 60 -pix_fmt yuv420p -movflags +faststart public/videos/m/vN.mp4` and
  `ffmpeg -ss 0.4 -i public/videos/vN.mp4 -frames:v 1 -q:v 4 public/posters/l/vN.jpg` (ffmpeg = node_modules/ffmpeg-static/ffmpeg.exe).
- Header dropdowns: one shared script, `src/nav.js` (`initHeaderNav`), used by main.js and page.js. It keeps exactly one panel open (`.is-open`; CSS `.nav.js-nav` hides the rest), uses hover intent, and brings a hidden header back when the pointer touches the top edge. Thumbnails use `data-src` and load on first use (`armNavThumbs`). Do not add CSS `:hover`/`:focus-within` openers for panels.
- OG images: `node scripts/_og-pages.mjs slug,slug > og-pages.json && python scripts/_og.py og-pages.json E:\qa` (fonts live in E:\qa), then delete og-pages.json.
- The generator warns when a title is over 60 or a description over 160 characters — fix the content, don't ignore it.
- The sections below describe the HOME engine; where they say "every page", read "the home page".

Multi-page (read ROADMAP.md for the vision, phases and status)
- 11 sub-pages + 404 are GENERATED: `site/content.mjs` (content as data) -> `scripts/pages.mjs` -> `<slug>/index.html`. Never edit generated HTML. `npm run pages` regenerates (also runs before dev/build). `vite.config.js` is multi-page (`appType: 'mpa'`).
- `src/main.js` is the one engine for all pages; builders no-op when their scene is absent. Section attributes: `data-card`, `data-video`, `data-letterbox`, `data-section`; lit paragraph gold words via `data-keys`; pinned `.dest`/`.booking` take N chapters/steps (`style="--n:N"`).
- `src/modules.js` — sub-page scenes (FAQ, review wall, next chapter) and `buildNav`: internal links raise the curtain, set `sessionStorage['tq-cut']`, navigate; the next page boots under the curtain (`html.is-arriving`, inline script after `.curtain`). New page = add its name to `NAMES` in modules.js and to `MENU` in scripts/pages.mjs if it belongs in the menu.
- `site/reviews.json` — 157 Google review excerpts (snapshot 24 Nov 2026), verbatim. Do not correct their spelling.
- Header `.nav` (in index.html, shared by all pages via the generator): Destinations and Tours dropdowns + Reviews, Our story, Contact. Hidden below 1240px (burger menu covers it). The header slides away on scroll down (after 140px) and returns on scroll up — logic in `buildDetails`. New page = add its link to `.nav` too.
- Long shell heredocs get truncated in this environment; write files with the file tool.

- Phones (`phone()`, vw < 820): text scenes use `away()` (card out, film dimmed), chapters use `frame()` (DOM-measured film window). Keep text off the card on phones.
- Pages: 13 generated (+404) incl. `/gallery/` (reel + `sheet` contact sheet + lightbox, `buildGallery` in modules.js) and `/privacy/` (`legal` scene). Film titles live in `src/films.js` (shared by reel, sheet, lightbox).
- Fonts are self-hosted (`public/fonts`, `src/fonts.css`). OG images per page in `public/og/` (`scripts/_og.py`).
- In JS patch scripts never use String.replace with a replacement string containing `$$` (it collapses to `$`); pass a function.
- Headless QA without the IDE browser: playwright-core in E:\qa (`shot.mjs`, `qa.mjs`) with the cached Chromium; run node with `MSYS_NO_PATHCONV=1` in Git Bash. SwiftShader is slow — wait 5s+ before screenshots or card poses look mid-transition.

Client facts (confirmed by owner)
- The main person of Travel Que is **Ishfaq** — use his name for team/driver/guide references in site copy.
- "sarwar hussain" appears only inside a verbatim customer Google review (Saketh Vishnu) — keep it as-is there, it is a quote, not our copy.

# SEO research — keyword map and fact sheet

Researched 29 Dec 2026. Read with ROADMAP.md "Phase 7".

## Method (be honest about it)

- Phrases come from Google autocomplete (India, English) for 50 seed terms — raw output in
  `E:\qa\old\keywords.json` if that folder still exists; the useful part is copied below.
  Autocomplete order shows what people type most; it does NOT give monthly search volumes.
  If the owner wants volumes, he needs Google Keyword Planner (free with a Google Ads account)
  or Search Console after launch.
- Competitors checked: travelmykashmir.com, traveletioskashmir.com, viakashmir.in, kashmir.best,
  dekhokashmir.com, wintsumholidays.com, EaseMyTrip, Holidify. Pattern on every page that ranks:
  a direct answer in the first paragraph, an "at a glance" table, month/season table,
  distances, a day-wise itinerary, inclusions/exclusions, a long FAQ, and a price.
- We cannot match them on price (owner has not supplied prices). We can beat them on honesty,
  clarity, speed and the local-team angle. A real "from ₹" price is the single biggest missing
  ranking and conversion element — see ROADMAP open items.

## Keyword map (one primary phrase per page; never target the same phrase on two pages)

| Page | Primary | Secondary phrases to use naturally in headings/FAQ |
|---|---|---|
| `/` home | kashmir tour packages | kashmir travel agency, local travel agents in kashmir, kashmir tour operators, kashmir tour package from srinagar |
| `/kashmir-classic-5-nights-6-days/` | kashmir 5 nights 6 days package | kashmir 5 nights 6 days itinerary, kashmir itinerary 6 days, 5 nights 6 days kashmir itinerary from srinagar, how many days for kashmir trip |
| `/kashmir-honeymoon/` | kashmir honeymoon package | kashmir tour package for couple, kashmir honeymoon package for 5 days, best time to visit kashmir for honeymoon, dal lake houseboat stay |
| `/family-holidays/` | kashmir family tour packages | kashmir tour packages for family, best time to visit kashmir with family, kashmir with kids, senior citizens |
| `/group-holidays/` | kashmir group tour packages | kashmir group tour, group tour from chennai/mumbai/pune/delhi/bangalore (mention cities as examples of where groups come from — only Chennai is evidenced by a review) |
| `/kashmir-srinagar/` | srinagar tour package | places to visit in srinagar, things to do in srinagar, dal lake houseboat, shikara ride dal lake, tulip garden srinagar, best time to visit srinagar, how many days are enough for srinagar |
| `/kashmir-gulmarg/` | gulmarg tour package | gulmarg gondola tickets/booking/phase 1, things to do in gulmarg (except gondola), best time to visit gulmarg for snow/skiing, gulmarg snowfall time, srinagar to gulmarg distance |
| `/kashmir-pahalgam/` | pahalgam tour package | places to visit in pahalgam (in 1 day / 2 days / winter), things to do in pahalgam, betaab valley, aru valley, chandanwari, srinagar to pahalgam distance, best time to visit pahalgam |
| `/kashmir-sonamarg/` | sonamarg tour package | sonmarg (alternate spelling — use both), places to visit in sonamarg, thajiwas glacier, zero point, srinagar to sonamarg distance, sonamarg tunnel, is sonmarg worth visiting, best time to visit sonmarg |
| `/best-time-to-visit-kashmir/` (NEW) | best time to visit kashmir | kashmir in december / january / april / november / march, best time for snowfall, tulip garden opening, kashmir weather month by month, what to wear in kashmir |
| `/kashmir-tour-packages/` (NEW hub) | kashmir tour packages (supports home) | kashmir itinerary 3/4/5/7 days, kashmir tour packages for couple/family, from srinagar |
| `/kashmir-travel-guide/` (NEW, FAQ hub) | kashmir travel guide | how many days for kashmir, kashmir taxi / union taxi rules, what to wear in kashmir, how to reach kashmir |
| `/kashmir-trip-cost/` (BLOCKED) | kashmir trip cost | for couple / 4 person / per person — needs the owner's real prices; do not publish guesses |

Avoid: "is kashmir safe" as a target phrase. Do not write safety assurances; say that conditions
and access change and the team confirms what is open for the traveller's dates.

## On-page rules for every editorial page

1. `<title>` ≤ 60 characters, primary phrase first, brand last. Meta description 140–160 characters.
2. One `<h1>` containing the primary phrase in natural words. `<h2>` sections answer real queries
   ("Best time to visit Gulmarg", "Srinagar to Gulmarg: distance and drive").
3. First paragraph answers the main question directly in 2–3 sentences (featured-snippet shape).
4. An "at a glance" facts panel, at least one table, an FAQ (emits FAQPage JSON-LD automatically).
5. 900–1,500 words of real text per destination/tour page. No padding, no keyword stuffing.
6. Each page links to 3+ sibling pages inside the text (the generator's `[text](/slug/)` syntax).
7. All text is real HTML visible without JavaScript.

## Fact sheet (checked 29 Dec 2026 — re-check before changing numbers)

Sources: Directorate of Tourism Kashmir (kashmirtourismofficial.com), J&K Cable Car Corporation
(jammukashmircablecar.com), WMO/IMD climate normals 1991–2020 (via kashmiralmanac.com),
Wikivoyage, local guides (viakashmir.in, kashmir.best, dekhokashmir.com).

- Srinagar: 1,585 m. Dal Lake about 18–21 km² depending on source (say "about 18 square kilometres").
  Mughal gardens: Shalimar Bagh (1619), Nishat Bagh (1633), Chashme Shahi (1632). Pari Mahal,
  Shankaracharya temple, Hazratbal shrine, Nigeen Lake. Indira Gandhi Memorial Tulip Garden: about
  30 hectares, Asia's largest, opened 2007, blooms for roughly three to four weeks in March–April.
- Gulmarg: 2,650 m, about 50 km from Srinagar (1.5–2 h). Gondola run by JKCCC, two phases:
  Phase 1 Gulmarg → Kongdoori (about 3,080 m); Phase 2 Kongdoori → Apharwat (about 3,980 m).
  Phase 2 needs a Phase 1 ticket. Official booking: etickets.jammukashmircablecar.com. Tickets about
  ₹800 + ₹1,000 in late 2026 — DO NOT print ticket prices as fixed; say "check the official site".
  Phase 2 closes often for wind/visibility. Ski season roughly mid-December to March/mid-April.
- Pahalgam: 2,130 m, about 90 km from Srinagar (2.5–3 h). Aru Valley about 12 km (2,414 m);
  Betaab Valley on the Chandanwari road (sources disagree: 7 km vs 15 km — do not print a figure);
  Chandanwari about 16 km (2,895 m), start of the Amarnath Yatra route. Side valleys are served
  only by Pahalgam union taxis — your own cab stops in town. Government closure lists in 2025–26
  have closed some spots (Baisaran since April 2025; Chandanwari on the 7 July 2026 list).
  Always say "subject to what is open on your dates".
- Sonamarg ("meadow of gold"): about 2,730 m, about 80 km from Srinagar (2–3 h), Ganderbal
  district, on the road to Ladakh. Sonamarg (Z-Morh) Tunnel, 6.5 km, opened 13 January 2025 —
  winter access on clear days. Thajiwas glacier about 3 km from town (walk or pony; closed in deep
  winter). Zero Point is on the Zoji La road, reachable only when that road is open, by local
  union vehicles.
- Climate normals, day high / night low °C (Srinagar | Gulmarg | Pahalgam):
  Jan 7.1/−1.9 | 0.7/−7.7 | 4.9/−6.1 · Feb 10.5/0.7 | 1.8/−6.4 | 7.2/−3.9 · Mar 15.5/4.3 | 5.4/−2.7 | 12.5/−0.3
  Apr 20.6/7.9 | 10.4/1.9 | 17.6/3.3 · May 24.7/11.2 | 15.6/6.1 | 21.3/5.8 · Jun 28.5/15.0 | 19.3/9.4 | 24.2/8.9
  Jul 30.0/18.4 | 21.1/12.0 | 25.5/12.9 · Aug 29.7/17.8 | 20.5/11.7 | 25.4/13.0 · Sep 27.6/13.1 | 18.5/8.6 | 23.7/8.7
  Oct 23.0/6.2 | 14.2/3.8 | 19.9/2.6 · Nov 15.9/1.2 | 9.0/−0.6 | 13.1/−1.4 · Dec 9.9/−1.6 | 4.6/−4.8 | 7.9/−4.2
  Chillai Kalan = the 40 coldest days, 21 December to 29 January.

## Never invent
Prices, hotel names, discounts, guarantees, team bios, licences/registrations, years in business,
number of trips run. If the owner supplies them, add them — they are the strongest SEO/trust content.

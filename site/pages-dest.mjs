// Destination guides (layout: guide). Keywords and verified facts: site/SEO.md.
//
// CONTENT FORMAT (all site/pages-*.mjs files)
//   page.sections = [{ id, nav (short label for the table of contents), h (the <h2>), blocks: [...] }]
//   A block is one of:
//     "text"                         paragraph. Inline: **bold**, *italic*, [link](/slug/)
//     { h3: "…" }                    sub-heading
//     { ul: [...] } / { ol: [...] }  lists
//     { note: "…", label? }          gold call-out box
//     { cards: [[title, text, meta?], …] }
//     { table: { head: [...], rows: [[...], …], note?, caption? } }
//     { film: n, cap, wide? }        inline film window (n is 0-based, see src/films.js)
//     { days: [{ title, text, more?, tags? }] }   itinerary timeline
//     { steps: [[title, text], …] }  numbered steps
//     { cols: [[title, [...]], [title, [...]]], note2? }   two check-lists
//     { tours: ["classic", …] }      tour cards (keys of TOURS in content.mjs)
//     { links: [[title, href, sub], …] }
//     { quote: [text, name] }        a VERBATIM Google review excerpt only
//     { office: true } { wall: true } { sheet: true }
//   page.faq = [[question, answer], …]  -> rendered + FAQPage JSON-LD
// Rules: no invented prices, hotels, guarantees or team facts. Numbers come from site/SEO.md.

const CHECKED = '29 December 2026';
const dest = (o) => ({ kind: 'Destination', layout: 'guide', updated: CHECKED, ...o });

export const destPages = [
  dest({
    slug: 'kashmir-srinagar', name: 'Srinagar', film: 3, geo: [34.0837, 74.7973],
    filmCap: 'Dal Lake, Srinagar',
    title: 'Srinagar Tour Package & Travel Guide: Dal Lake, Gardens',
    desc: 'Srinagar tour packages planned by a Kashmir-based team. Places to visit, Dal Lake houseboats, shikara rides, the Tulip Garden, best time to visit and how many days you need.',
    teaser: 'Dal Lake, houseboats, the Mughal gardens and how many days the city deserves.',
    eyebrow: 'Kashmir destination guide',
    h1: 'Srinagar tour packages, *planned from the valley*',
    lead: 'Srinagar is where almost every Kashmir holiday begins and ends. The city sits at **1,585 m** around Dal Lake, and it works best with **two to three nights**: time for a shikara ride, the Mughal gardens and the old city, plus a base for day trips to [Gulmarg](/kashmir-gulmarg/) and [Sonamarg](/kashmir-sonamarg/). This guide covers what to see, when to come and how we build Srinagar into a route.',
    cta: 'Plan my Srinagar trip',
    facts: [['Altitude', '1,585 m'], ['Airport', 'Srinagar (SXR), about 12 km from the centre'], ['Stay', '2–3 nights'], ['Best months', 'March–June, September–October'], ['Known for', 'Dal Lake, houseboats, Mughal gardens']],
    sections: [
      { id: 'why', nav: 'Why Srinagar', h: 'Why Srinagar belongs in your *Kashmir route*', blocks: [
        'Srinagar is not a stop to get through on the way to the mountains. It is the one place in Kashmir where a lake, a living old city and four centuries of garden-making sit within a short drive of each other. Many travellers remember the quiet hour on the water more clearly than any viewpoint.',
        'It is also the practical centre of the valley. The airport is here, the roads to Gulmarg, Sonamarg and Pahalgam all start here, and you can unpack once and still see two mountain areas as day trips. That is why our [Kashmir Classic](/kashmir-classic-5-nights-6-days/) keeps the first three nights in Srinagar and returns for the last one.',
        { film: 18, cap: 'The Boulevard along Dal Lake, from above', wide: true },
      ] },
      { id: 'places', nav: 'Places to visit', h: 'Places to visit in *Srinagar*', blocks: [
        'You do not need to see everything. Choose by interest and leave room to sit by the water. These are the places most first visits are built around.',
        { cards: [
          ['Dal Lake', 'The heart of the city: about 18 square kilometres of open water, floating gardens and houseboats under the Zabarwan hills. Early morning and the hour before sunset are the calmest times to be out on a shikara.', 'The lake'],
          ['Nigeen Lake', 'A smaller, quieter lake joined to Dal by a channel. Travellers who want a houseboat night away from the busiest stretch often prefer it.', 'The lake'],
          ['Shalimar Bagh', 'The largest of the Mughal gardens, laid out in 1619, with terraces, water channels and old chinar trees.', 'Mughal garden'],
          ['Nishat Bagh', 'Twelve terraces stepping down towards the lake, laid out in 1633. The view across Dal is the reason to come.', 'Mughal garden'],
          ['Chashme Shahi & Pari Mahal', 'The smallest Mughal garden, built in 1632 around a natural spring, with the terraced ruins of Pari Mahal on the hill above it.', 'Mughal garden'],
          ['Tulip Garden', 'The Indira Gandhi Memorial Tulip Garden, about 30 hectares at the foot of the Zabarwan range and the largest in Asia. It blooms for only three to four weeks in spring.', 'Seasonal'],
          ['Shankaracharya Temple', 'A stone Shiva temple on a hilltop above the city, reached by a road and then a flight of steps, with a wide view over Dal Lake.', 'Heritage'],
          ['Hazratbal & the old city', 'The white marble Hazratbal shrine stands on the northern shore of Dal. The old city along the Jhelum has wooden mosques, bridges and markets for those who enjoy walking.', 'Heritage'],
        ] },
        { note: 'Garden and shrine timings, entry fees and security arrangements change. We confirm what is open on your dates when we prepare the day plan.' },
      ] },
      { id: 'things', nav: 'Things to do', h: 'Things to do in Srinagar, *beyond the checklist*', blocks: [
        { ul: [
          '**Take a shikara at the right hour.** A shikara ride on Dal Lake is the classic Srinagar experience. Ask us to state the duration and whether it is shared or private in your quotation, so the cost is clear before you arrive.',
          '**See the floating market early.** Vegetable sellers trade from boats at first light. It needs an early start, so it suits travellers who are happy to be on the water before sunrise.',
          '**Spend a night on a houseboat.** Houseboats on Dal and Nigeen are moored, not cruising, and are graded by category. Facilities vary a great deal, so compare the actual boat, not only the label.',
          '**Walk a garden slowly.** One garden seen properly is better than three seen in a hurry. Spring and autumn, when the chinars turn, are the best seasons for it.',
          '**Leave time for the markets.** Kashmiri shawls, papier-mâché, walnut wood, saffron and dry fruit are sold across the city.',
        ] },
      ] },
      { id: 'best-time', nav: 'Best time', h: 'Best time to visit *Srinagar*', blocks: [
        'Srinagar can be visited all year, and each season gives a different city. For gardens and mild days, come between **March and June** or in **September and October**. For snow in the city itself you need luck as well as timing: it falls mainly between late December and February, and some winters bring very little.',
        { table: { head: ['Season', 'Months', 'Day / night', 'What to expect'], rows: [
          ['Spring', 'March – April', '15–21°C / 4–8°C', 'Almond blossom, then the Tulip Garden for three to four weeks. Showers are common, so carry a layer.'],
          ['Summer', 'May – August', '25–30°C / 11–18°C', 'Warm days, long evenings on the lake, gardens in full leaf. The busiest season for families.'],
          ['Autumn', 'September – November', '16–28°C / 1–13°C', 'Clear light and chinar trees turning gold and red. October is the driest month of the year.'],
          ['Winter', 'December – February', '7–11°C / −2–1°C', 'Cold and quiet. Chillai Kalan, the forty coldest days, runs from 21 December to 29 January.'],
        ], note: 'Temperatures are 30-year averages (1991–2020) from the India Meteorological Department station in Srinagar. Any single year can differ. For a month-by-month view of the whole valley, see [the best time to visit Kashmir](/best-time-to-visit-kashmir/).' } },
        { h3: 'When does the Tulip Garden open?' },
        'The opening date is announced each year and depends on the weather, but the bloom usually falls between late March and mid-April and lasts three to four weeks. If tulips are the reason for your trip, tell us, and we will plan around the announced dates instead of guessing.',
      ] },
      { id: 'days', nav: 'How many days', h: 'How many days are *enough for Srinagar?*', blocks: [
        { table: { head: ['If you have', 'What fits comfortably'], rows: [
          ['1 night', 'A shikara ride and one or two gardens. Enough for a first impression at the start or end of a route.'],
          ['2 nights', 'The lake, the three Mughal gardens or the old city, and unhurried evenings. The usual minimum we suggest.'],
          ['3 nights', 'Everything above, with Srinagar as the base for a full-day trip to [Gulmarg](/kashmir-gulmarg/) or [Sonamarg](/kashmir-sonamarg/).'],
          ['4 nights', 'Both mountain day trips from one hotel, which suits families who prefer not to repack.'],
        ] } },
      ] },
      { id: 'stay', nav: 'Hotel or houseboat', h: 'Hotel or houseboat: *where to stay*', blocks: [
        'A hotel gives you easier road access, more room and predictable facilities, which matters with children, seniors or a lot of luggage. A houseboat gives you the lake at your door and an experience you will not find elsewhere in India, with smaller rooms and a short boat transfer to reach it.',
        'Many travellers do both: one night on a houseboat and the rest in a hotel. We do not name a property on this page, because the right one depends on your dates, budget and what is available. Your quotation names the property or category, the room type, the number of nights and the meal plan, so you can check it before you pay anything.',
      ] },
      { id: 'reach', nav: 'Getting there', h: 'How to reach Srinagar and *get around*', blocks: [
        { ul: [
          '**By air:** Srinagar International Airport (SXR) has direct flights from Delhi and other Indian cities. It is about 12 km from the city centre. Allow extra time on departure, as airport security is thorough.',
          '**By road:** the national highway links Jammu and Srinagar. It is a long mountain drive and can close after heavy rain or snow.',
          '**From Srinagar:** [Gulmarg](/kashmir-gulmarg/) is about 50 km (1.5 to 2 hours), [Sonamarg](/kashmir-sonamarg/) about 80 km (2 to 3 hours) and [Pahalgam](/kashmir-pahalgam/) about 90 km (2.5 to 3 hours).',
          '**In the city:** sightseeing is by road, in the vehicle named in your quotation. Traffic along the Boulevard can be slow in the evening in peak season.',
        ] },
      ] },
      { id: 'tours', nav: 'Tours from here', h: 'Tours that *begin in Srinagar*', blocks: [
        'Each of these routes starts and ends in Srinagar. Each can be shortened, extended or re-ordered around your dates.',
        { tours: ['classic', 'honeymoon', 'family', 'group'] },
      ] },
    ],
    faqTitle: 'Srinagar: questions travellers ask',
    faq: [
      ['How many days are enough for Srinagar?', 'Two nights cover the lake, a shikara ride and the Mughal gardens without rushing. Three or four nights let you use Srinagar as a base for day trips to Gulmarg and Sonamarg, so you unpack only once.'],
      ['What is the best time to visit Srinagar?', 'March to June and September to October give the most comfortable weather for gardens and the lake. Late March to mid-April is tulip season. December to February is cold, with a chance of snow in the city.'],
      ['Is a shikara ride included in a Srinagar tour package?', 'Only if it is written in your quotation. Ask for the duration and whether the ride is private or shared, so there is no separate bargaining at the ghat.'],
      ['Should I stay in a houseboat or a hotel?', 'A houseboat is an experience; a hotel is more practical. Many guests take one houseboat night and stay in a hotel for the rest. Facilities differ widely between boats, so we confirm the actual boat or category in writing.'],
      ['Does it snow in Srinagar?', 'It can, mainly from late December to February, but snowfall in the city is not reliable. For a much better chance of snow, plan a day in Gulmarg or Sonamarg.'],
      ['How far is Srinagar from Gulmarg, Pahalgam and Sonamarg?', 'Gulmarg is about 50 km, Sonamarg about 80 km and Pahalgam about 90 km by road. Gulmarg and Sonamarg work as day trips; Pahalgam is better with a night there.'],
    ],
    related: ['kashmir-gulmarg', 'kashmir-classic-5-nights-6-days', 'best-time-to-visit-kashmir'],
    plan: { title: ['Ready to', 'see Srinagar?'], topic: 'Srinagar' },
  }),

  dest({
    slug: 'kashmir-gulmarg', name: 'Gulmarg', film: 9, geo: [34.0484, 74.3805],
    filmCap: 'The Gulmarg Gondola above the pines',
    title: 'Gulmarg Tour Package & Guide: Gondola, Snow, Best Time',
    desc: 'Gulmarg tour packages from a Kashmir-based team. Gondola Phase 1 and 2 explained, things to do, best time for snow and skiing, and the distance from Srinagar.',
    teaser: 'The gondola explained, when the snow comes, and day trip or overnight.',
    eyebrow: 'Kashmir destination guide',
    h1: 'Gulmarg tour packages: gondola, snow and *an honest plan*',
    lead: 'Gulmarg is a mountain meadow at **2,650 m**, about **50 km from Srinagar**, and the home of the Gulmarg Gondola. Most travellers visit as a **full-day trip**; a night there suits skiers and anyone who wants the meadow after the day visitors leave. Snow is likeliest from **mid-December to March**. Below: what the gondola really involves, what else there is to do, and how to plan the day.',
    cta: 'Plan my Gulmarg visit',
    facts: [['Altitude', '2,650 m'], ['From Srinagar', 'About 50 km · 1.5–2 hours'], ['Visit as', 'Day trip or 1 night'], ['Snow season', 'Mid-December – March'], ['Known for', 'Gondola, skiing, meadows']],
    sections: [
      { id: 'why', nav: 'Why Gulmarg', h: 'Why visit *Gulmarg*', blocks: [
        'Gulmarg means “meadow of flowers”. In summer it is a wide green bowl ringed by pine forest; in winter the same bowl is under deep snow and becomes India’s best-known ski area. It is the place in Kashmir where the mountain itself is the main event.',
        'Before you plan the day, decide what you want from it: the view from the top of the gondola, your first time in snow, a lesson on skis, or simply a long walk across the meadow. That one decision shapes the timing, the tickets you need and whether a night in Gulmarg is worth it.',
        { film: 5, cap: 'The Gulmarg Gondola over the summer meadow', wide: true },
      ] },
      { id: 'gondola', nav: 'The gondola', h: 'The Gulmarg Gondola: *Phase 1 and Phase 2*', blocks: [
        'The gondola is run by the Jammu & Kashmir Cable Car Corporation, a government undertaking, and it climbs in two separate stages. You buy a ticket for each stage, and you cannot ride the second without the first.',
        { table: { head: ['', 'Phase 1', 'Phase 2'], rows: [
          ['Route', 'Gulmarg to Kongdoori', 'Kongdoori to Apharwat'],
          ['Top station', 'About 3,080 m', 'About 3,980 m'],
          ['Good for', 'Families, seniors, first-timers. A wide bowl with snow activities in season.', 'Big views and snow late into spring. Colder, windier and higher.'],
          ['Reliability', 'Runs most days, weather permitting', 'Closes often for wind, cloud or heavy snow'],
        ] } },
        { ul: [
          '**Book early.** Tickets are sold on the corporation’s official site, [etickets.jammukashmircablecar.com](https://etickets.jammukashmircablecar.com), and popular dates sell out. Prices and the booking window are set by the corporation and change, so check the site for the current figure.',
          '**Tell us if you want it.** A Gulmarg tour does not automatically include gondola tickets. If you want us to arrange them, we list the phase and the cost as its own line in your quotation.',
          '**Have a plan B.** If Phase 2 is closed on the day, Phase 1 and the meadow still make a full visit. We agree the alternative with you in advance.',
          '**Mind the altitude.** Apharwat is close to 4,000 m. Go slowly, keep warm, and skip Phase 2 if anyone in the group is unwell. For any medical condition, ask your doctor before you travel.',
        ] },
      ] },
      { id: 'things', nav: 'Things to do', h: 'Things to do in Gulmarg, *with or without the gondola*', blocks: [
        { cards: [
          ['Walk the meadow', 'The simplest and often the best thing to do. A circular road runs around the bowl, with the golf course, the old church and the small hilltop temple along the way.', 'All year'],
          ['Snow play & sledging', 'In winter, sledges, snow bikes and guides are offered at the meadow and at Kongdoori. Agree the price before you start; these are paid locally and are not part of a tour price unless listed.', 'Winter'],
          ['Skiing & snowboarding', 'Beginner slopes sit near the meadow, with instructors and equipment for hire. Experienced skiers come for the upper mountain. The season usually runs from mid-December into March.', 'Winter'],
          ['Pony rides', 'Ponies are the traditional way around the meadow for those who prefer not to walk. Rates are set locally; confirm the route and price first.', 'Summer'],
          ['Drung waterfall', 'Near Tangmarg, at the foot of the climb to Gulmarg. In deep winter the fall freezes into a wall of ice, and it makes an easy stop on the way up or down.', 'On the way'],
          ['Do less, on purpose', 'Tea with a view, an hour in the snow, a slow lunch. One main activity and time around it makes a better day than a list.', 'Our advice'],
        ] },
        { film: 20, cap: 'The ski slopes above the meadow in winter', wide: true },
      ] },
      { id: 'best-time', nav: 'Best time', h: 'Best time to visit Gulmarg, *for snow or for green*', blocks: [
        'For **snow and skiing**, come between mid-December and March; January and February are the most dependable. For **green meadows and wildflowers**, come between May and September. April, October and November are quieter months in between, when the meadow may be bare but snow often remains on the upper mountain.',
        { table: { head: ['Month', 'Day / night', 'What to expect'], rows: [
          ['December', '5°C / −5°C', 'The snow season begins. Early December can still be thin.'],
          ['January', '1°C / −8°C', 'The coldest month and usually deep snow. Peak ski season.'],
          ['February', '2°C / −6°C', 'Heavy snowfalls and good skiing.'],
          ['March', '5°C / −3°C', 'Snow on the slopes, longer days.'],
          ['April', '10°C / 2°C', 'The meadow melts out; snow stays higher up.'],
          ['May – June', '16–19°C / 6–9°C', 'Green meadow, flowers, snow still on Apharwat.'],
          ['July – August', '21°C / 12°C', 'The warmest weeks. Cool compared with the plains.'],
          ['September – October', '14–19°C / 4–9°C', 'Clear days, autumn colour, cold nights.'],
          ['November', '9°C / −1°C', 'Quiet. The first snow is possible.'],
        ], note: 'Averages for 1991–2020 from the India Meteorological Department station at Gulmarg. Snowfall and clear views are never guaranteed for a particular date.' } },
        { film: 22, cap: 'The same road in winter and in summer' },
      ] },
      { id: 'reach', nav: 'From Srinagar', h: 'Srinagar to Gulmarg: *distance and the drive*', blocks: [
        'Gulmarg is about **50 km** from Srinagar, usually **1.5 to 2 hours** each way. The road runs across the valley floor to Tangmarg and then climbs through pine forest for the last stretch.',
        { ul: [
          'After fresh snowfall, the climb above Tangmarg may need snow chains or a local four-wheel-drive vehicle. When that applies, we tell you the arrangement and the cost beforehand.',
          'Leave Srinagar early. The gondola queue, the light and the road are all better before mid-morning.',
          'Inside Gulmarg, some local movement is handled by local operators and ponies, not by your own vehicle.',
        ] },
      ] },
      { id: 'stay', nav: 'Day trip or overnight', h: 'Day trip or *a night in Gulmarg?*', blocks: [
        { cols: [
          ['Choose a day trip if…', ['You are based in Srinagar and want to unpack once', 'The gondola and an hour in the snow are your main aims', 'You are travelling with small children or seniors who prefer a lower altitude at night', 'Your trip is five or six days in total']],
          ['Choose a night if…', ['You want to ski or take lessons', 'You want the meadow at sunrise and after the day visitors leave', 'Phase 2 matters to you: two mornings give two chances with the weather', 'You have seven days or more']],
        ] },
        'On our [Kashmir Classic](/kashmir-classic-5-nights-6-days/), Gulmarg is Day 2, a full-day trip from [Srinagar](/kashmir-srinagar/). On a [honeymoon route](/kashmir-honeymoon/) it is often worth an overnight stay. Either way, the choice is written into your itinerary.',
      ] },
    ],
    faqTitle: 'Gulmarg: questions travellers ask',
    faq: [
      ['Is the gondola included in a Gulmarg tour package?', 'Not automatically. Gondola tickets are sold by the Jammu & Kashmir Cable Car Corporation and are booked separately. If you want us to arrange them, the phase and cost appear as a separate line in your written quotation.'],
      ['What is the difference between Gondola Phase 1 and Phase 2?', 'Phase 1 runs from Gulmarg to Kongdoori at about 3,080 m and suits all ages. Phase 2 continues to Apharwat at about 3,980 m for higher views and more snow, but it closes more often for wind and visibility. You need a Phase 1 ticket to ride Phase 2.'],
      ['When does it snow in Gulmarg?', 'The snow season usually runs from mid-December to March, with January and February the most reliable. Early December and late March vary from year to year. Snow on a given date is never guaranteed.'],
      ['What can we do in Gulmarg without the gondola?', 'Walk the meadow, play in the snow, try a ski lesson, take a pony ride, visit the church and the hilltop temple, and stop at Drung waterfall near Tangmarg. Many guests enjoy the day without going up at all.'],
      ['How far is Gulmarg from Srinagar?', 'About 50 km by road, usually 1.5 to 2 hours each way. After fresh snow the last climb from Tangmarg may need chains or a local four-wheel-drive vehicle.'],
      ['Is one day enough for Gulmarg?', 'Yes for most travellers: a full day covers the gondola and time in the meadow. Stay a night if you want to ski, see the meadow at dawn or have a second chance at Phase 2.'],
      ['Is Gulmarg suitable for children and senior citizens?', 'The meadow and Phase 1 suit most ages. Phase 2 is close to 4,000 m and cold, so we suggest deciding on the day. For any medical condition, please take a doctor’s advice before travelling.'],
    ],
    related: ['kashmir-srinagar', 'kashmir-sonamarg', 'kashmir-honeymoon'],
    plan: { title: ['Ready to', 'see Gulmarg?'], topic: 'Gulmarg' },
  }),

  dest({
    slug: 'kashmir-pahalgam', name: 'Pahalgam', film: 14, geo: [34.0161, 75.315],
    filmCap: 'The Lidder valley from above',
    title: 'Pahalgam Tour Package & Guide: Aru, Betaab, Best Time',
    desc: 'Pahalgam tour packages from a Kashmir-based team. Places to visit in Pahalgam, Aru and Betaab Valley, the local taxi rule, best time to visit and the drive from Srinagar.',
    teaser: 'The Lidder valley, Aru and Betaab, and why it deserves a night.',
    eyebrow: 'Kashmir destination guide',
    h1: 'Pahalgam tour packages: *a valley stay* worth slowing down for',
    lead: 'Pahalgam is a river valley town at **2,130 m**, about **90 km from Srinagar**, where the Lidder runs through pine forest. It is the one place on a Kashmir route that is better with **a night or two** than as a day trip. From town, local taxis take you to **Aru Valley** and **Betaab Valley**. This guide explains what to see, how the local taxi system works and when to come.',
    cta: 'Plan my Pahalgam trip',
    facts: [['Altitude', '2,130 m'], ['From Srinagar', 'About 90 km · 2.5–3 hours'], ['Stay', '1–2 nights'], ['Best months', 'April–June, September–October'], ['Known for', 'Lidder river, Aru, Betaab']],
    sections: [
      { id: 'why', nav: 'Why Pahalgam', h: 'Why Pahalgam is *the slow chapter*', blocks: [
        'Pahalgam means “village of shepherds”. After the lake and the city, it changes the rhythm of a trip: a river outside the window, forest on both sides of the valley and very little you are obliged to do. It is lower than [Gulmarg](/kashmir-gulmarg/), which makes it comfortable for children and older travellers.',
        'The drive from [Srinagar](/kashmir-srinagar/) takes most of a morning, which is why we plan Pahalgam as an overnight stay. A day trip means five to six hours in the vehicle for two or three hours in the valley, and that is the wrong way round.',
        { film: 1, cap: 'The Lidder river at Pahalgam', wide: true },
      ] },
      { id: 'places', nav: 'Places to visit', h: 'Places to visit in *Pahalgam*', blocks: [
        { cards: [
          ['Aru Valley', 'A small village and meadow about 12 km up the west branch of the Lidder, at roughly 2,400 m. Quiet, open and the start of several treks. Good for a walk and a long tea.', 'Side valley'],
          ['Betaab Valley', 'A riverside park on the Chandanwari road, named after a 1983 film shot here. Lawns, footbridges and easy paths make it the gentlest outing for families.', 'Side valley'],
          ['Chandanwari', 'About 16 km from town at 2,895 m, where the road ends and the Amarnath Yatra trail begins. Snow lingers here into early summer. Access has been restricted at times; see the note below.', 'Side valley'],
          ['The Lidder river', 'The river runs through town. Walking its bank costs nothing and is, for many guests, the best hour of the stay.', 'In town'],
          ['Pahalgam town', 'A single main street with cafés, shawl shops and the taxi stand, plus a golf course above the river.', 'In town'],
          ['On the way', 'The Srinagar road passes the saffron fields of Pampore, which flower in late October and early November, the stone temple ruins at Awantipora and the apple orchards of south Kashmir.', 'The drive'],
        ] },
        { note: 'Since 2025 the administration has closed some tourist spots around Pahalgam at different times, and the list has changed more than once. We check what is open for your dates and plan the outing around it. Please do not rely on an old itinerary or video.', label: 'Access changes' },
      ] },
      { id: 'taxi', nav: 'Local taxi rule', h: 'The local taxi rule, *explained plainly*', blocks: [
        'This surprises many first-time visitors, so it is better to know it before you arrive. Your tour vehicle can bring you to Pahalgam and to your hotel, but it is **not allowed to drive to Aru, Betaab or Chandanwari**. Those trips are run only by vehicles of the Pahalgam taxi union, hired at the stand in town at rates the union sets.',
        { ul: [
          'It is an established local system that keeps sightseeing income in the valley. It applies to every visitor and every travel company.',
          'The union charges per vehicle, by vehicle type and by the number of valleys you visit. The rate board is at the stand.',
          'In your quotation we state clearly whether the local taxi is included or to be paid directly, so the cost is not a surprise on the day.',
        ] },
      ] },
      { id: 'things', nav: 'Things to do', h: 'Things to do in *Pahalgam*', blocks: [
        { ul: [
          '**Do the valley circuit.** Aru and Betaab in one outing take four to five hours with stops.',
          '**Walk by the river.** Morning and late afternoon are best, when the light comes down the valley.',
          '**Ride a pony.** Ponies go to the meadows above town. Agree the destination and the price before you set off.',
          '**Try rafting in season.** Short stretches of the Lidder are rafted in summer when the water level allows.',
          '**Sit still.** Order tea, watch the water. Pahalgam rewards an empty afternoon more than a full one.',
        ] },
        { film: 16, cap: 'Rapids on a mountain river in summer', wide: true },
      ] },
      { id: 'best-time', nav: 'Best time', h: 'Best time to visit *Pahalgam*', blocks: [
        'For green meadows and comfortable days, visit between **April and June** or in **September and October**. July and August are warm and pleasant, but the Amarnath Yatra passes through Pahalgam in those weeks, which brings crowds and traffic controls. Winter is snowy, quiet and cold, with fewer hotels open.',
        { table: { head: ['Season', 'Months', 'Day / night', 'What to expect'], rows: [
          ['Spring', 'March – April', '13–18°C / 0–3°C', 'Snow retreating up the slopes, the river running high.'],
          ['Early summer', 'May – June', '21–24°C / 6–9°C', 'Green valley and the most popular weeks for families.'],
          ['Yatra season', 'July – August', '25°C / 13°C', 'Warm days. The pilgrimage brings heavy traffic and checks on the road.'],
          ['Autumn', 'September – October', '20–24°C / 3–9°C', 'Clear, crisp and uncrowded.'],
          ['Winter', 'November – February', '5–13°C / −6–−1°C', 'Snow in the valley and sharp nights. Road conditions decide the plan.'],
        ], note: 'Averages for 1991–2020 from the India Meteorological Department station at Pahalgam. Yatra dates are announced each year.' } },
      ] },
      { id: 'reach', nav: 'From Srinagar', h: 'Srinagar to Pahalgam: *distance and the drive*', blocks: [
        'Pahalgam is about **90 km** from Srinagar and takes **2.5 to 3 hours** without long stops. The route follows the highway south through Pampore and Awantipora to Anantnag, then turns up the Lidder valley.',
        'It is one of the more interesting drives in Kashmir, and breaks can be discussed: saffron fields in season, the Awantipora ruins, an orchard stop. If you are continuing to the airport the next day, we keep the return to Srinagar for the afternoon before your flight, never the same morning.',
      ] },
      { id: 'days', nav: 'How long', h: 'One day, one night or *two nights?*', blocks: [
        { table: { head: ['Plan', 'What you get'], rows: [
          ['Day trip from Srinagar', 'Five to six hours on the road for a short visit. Possible, but we rarely recommend it.'],
          ['1 night', 'Arrive by lunch, an afternoon by the river, the side valleys next morning, then back to Srinagar. This is how the [Kashmir Classic](/kashmir-classic-5-nights-6-days/) does it.'],
          ['2 nights', 'A full unhurried day in the valley between two easy travel days. The best choice for [families](/family-holidays/) and [honeymoons](/kashmir-honeymoon/).'],
        ] } },
      ] },
    ],
    faqTitle: 'Pahalgam: questions travellers ask',
    faq: [
      ['How many days are enough for Pahalgam?', 'One night is the minimum we suggest, because the drive from Srinagar takes 2.5 to 3 hours each way. Two nights give you a full day in the valley without travel.'],
      ['Which places can we visit in Pahalgam?', 'The main outings are Aru Valley and Betaab Valley, with Chandanwari further up the same road, plus the Lidder riverside and the town itself. What is open can change with official orders, so we confirm it for your dates.'],
      ['Can our own cab go to Aru Valley and Betaab Valley?', 'No. Those trips are run only by Pahalgam taxi union vehicles hired at the stand in town. Your quotation states whether that local taxi is included or paid directly.'],
      ['What is the best time to visit Pahalgam?', 'April to June and September to October. July and August are also pleasant but busy with the Amarnath Yatra. Winter brings snow and cold nights.'],
      ['How far is Pahalgam from Srinagar?', 'About 90 km, a drive of 2.5 to 3 hours via Pampore, Awantipora and Anantnag.'],
      ['Is Pahalgam good for families with children and seniors?', 'Yes. At 2,130 m it is lower than Gulmarg, the walks are gentle and Betaab Valley has level paths. For any medical condition, take a doctor’s advice before travelling.'],
      ['Is Pahalgam open in winter?', 'The town is usually reachable in winter, but snow can affect the road and the side valleys, and fewer hotels operate. We check conditions before confirming a winter night there.'],
    ],
    related: ['kashmir-sonamarg', 'family-holidays', 'kashmir-classic-5-nights-6-days'],
    plan: { title: ['Ready to', 'see Pahalgam?'], topic: 'Pahalgam' },
  }),

  dest({
    slug: 'kashmir-sonamarg', name: 'Sonamarg', film: 15, geo: [34.3032, 75.2931],
    filmCap: 'Winter ice in the high valley',
    title: 'Sonamarg Tour Package & Guide: Thajiwas, Zero Point',
    desc: 'Sonamarg (Sonmarg) tour packages from a Kashmir-based team. Thajiwas glacier, Zero Point, the new tunnel and winter access, best time to visit and the drive from Srinagar.',
    teaser: 'Thajiwas glacier, Zero Point and what the new tunnel changed.',
    eyebrow: 'Kashmir destination guide',
    h1: 'Sonamarg tour packages: *the meadow of gold*, planned realistically',
    lead: 'Sonamarg, also spelt Sonmarg, is a high valley at about **2,730 m**, roughly **80 km from Srinagar** on the road to Ladakh. Most travellers visit as a **full-day trip** for the **Thajiwas glacier** and, when the road is open, the snow at **Zero Point**. Since the Sonamarg Tunnel opened in January 2025, the valley can be reached in winter too. Here is what to expect, and what depends on the season.',
    cta: 'Plan my Sonamarg visit',
    facts: [['Altitude', 'About 2,730 m'], ['From Srinagar', 'About 80 km · 2–3 hours'], ['Visit as', 'Full-day trip'], ['Best months', 'May–October'], ['Known for', 'Thajiwas glacier, Zero Point']],
    sections: [
      { id: 'why', nav: 'Why Sonamarg', h: 'Is Sonamarg *worth visiting?*', blocks: [
        'Yes, if landscape is what you came to Kashmir for. Sonamarg is the most dramatic of the valley’s day trips: the Sindh river beside the road, rock walls closing in, and glaciers hanging above a long green meadow. It feels wilder and less arranged than [Gulmarg](/kashmir-gulmarg/).',
        'It is also the day with the most driving, so it deserves a realistic plan. The journey is part of the experience, and the time you actually spend in the meadow matters more than the number of points you tick off.',
        { film: 6, cap: 'Pony trail in the Sonamarg meadow', wide: true },
      ] },
      { id: 'places', nav: 'Places to visit', h: 'Places to visit in *Sonamarg*', blocks: [
        { cards: [
          ['Thajiwas glacier', 'The main reason most people come. The glacier valley is about 3 km from the town, reached on foot or by pony through birch and pine. Snow lies here well into summer.', 'Walk or pony'],
          ['Zero Point', 'A snow spot on the Zoji La road beyond Sonamarg, reached only by local union vehicles and only when that road is open, usually from late spring to autumn.', 'Seasonal'],
          ['The Sindh river', 'The river runs the length of the valley. Riverside stops on the drive are as memorable as the destination.', 'The drive'],
          ['The meadow', 'The open grassland around the town, with ponies, tea stalls and long views to the peaks. No ticket and no hurry.', 'In town'],
          ['Baltal', 'About 15 km further on, at the foot of the Zoji La, and a base camp for the Amarnath Yatra in season.', 'Further on'],
          ['The Sonamarg Tunnel', 'The 6.5 km tunnel from Gagangir that bypasses the old avalanche-prone stretch. You drive through it on the way in.', 'On the way'],
        ] },
        { note: 'The Thajiwas trail and the road to Zero Point close under snow in winter, and access can also change by official order. We confirm what is reachable for your dates before the day is fixed.', label: 'Seasonal access' },
      ] },
      { id: 'tunnel', nav: 'Winter & the tunnel', h: 'The Sonamarg Tunnel and *winter access*', blocks: [
        'Until 2025, Sonamarg was cut off by snow for months each winter. The **6.5 km Sonamarg Tunnel**, also called the Z-Morh Tunnel, opened on **13 January 2025** and now carries the road under the stretch that used to close.',
        { ul: [
          'Sonamarg town can now be reached on clear winter days, which has made it a snow destination as well as a summer one.',
          'The road still closes after heavy snowfall and during avalanche warnings, sometimes for a day or more.',
          'In deep winter the glacier trail and Zero Point remain closed. A winter visit is about the snowbound valley itself.',
          'The Zoji La pass beyond Sonamarg, towards Kargil and Leh, still closes in winter.',
        ] },
        'For a winter trip, the traffic advisory should be checked on the morning of travel, and it is worth agreeing an alternative day plan with us in advance.',
      ] },
      { id: 'things', nav: 'Things to do', h: 'Things to do in *Sonamarg*', blocks: [
        { ul: [
          '**Walk or ride to Thajiwas.** Allow two to three hours for the return trip with time at the top. Pony rates are fixed locally; agree the destination and price before starting.',
          '**Go on to Zero Point when it is open.** This needs a local union vehicle from Sonamarg. We tell you in advance whether it is in your quotation or paid on the spot.',
          '**Play in the snow.** Sledging is offered at Thajiwas and Zero Point in season.',
          '**Stop by the river.** Ask your driver for a riverside halt on the way back, when the light is lower.',
          '**Keep lunch simple.** There are simple restaurants in the town.',
        ] },
      ] },
      { id: 'best-time', nav: 'Best time', h: 'Best time to visit *Sonamarg*', blocks: [
        'The classic season is **May to October**, when the meadow is green, the glacier trail is open and the road to Zero Point is usually clear. **December to March** is for travellers who want deep snow and accept that the day depends on the weather.',
        { table: { head: ['Season', 'Months', 'What to expect'], rows: [
          ['Late spring', 'April – May', 'Snow melting back, the valley opening up. The Zoji La road usually reopens during this period.'],
          ['Summer', 'June – August', 'Green meadow, glacier snow above, the busiest weeks. The Amarnath Yatra uses the Baltal route in July and August.'],
          ['Autumn', 'September – October', 'Golden grass, clear air and few people. The first snow can arrive in October.'],
          ['Winter', 'November – March', 'Deep snow. Town reachable through the tunnel on clear days; glacier trail and Zero Point closed.'],
        ], note: 'Sonamarg is noticeably colder than Srinagar in every season. Carry a warm layer even in June.' } },
      ] },
      { id: 'reach', nav: 'From Srinagar', h: 'Srinagar to Sonamarg: *distance and the drive*', blocks: [
        'Sonamarg is about **80 km** from Srinagar, a drive of **2 to 3 hours** each way. The road runs north through Ganderbal and Kangan and then follows the Sindh river up the valley to the tunnel at Gagangir.',
        { ul: [
          'Leave Srinagar early; the return in the late afternoon is slower.',
          'Your vehicle takes you to Sonamarg town. Zero Point and some local points are served by Sonamarg union vehicles only.',
          'Sonamarg and [Gulmarg](/kashmir-gulmarg/) are in different directions from Srinagar. They are two separate days, not one.',
        ] },
      ] },
      { id: 'route', nav: 'In your route', h: 'How Sonamarg fits *your Kashmir route*', blocks: [
        'On the [Kashmir Classic](/kashmir-classic-5-nights-6-days/), Sonamarg is Day 3: a full-day trip from [Srinagar](/kashmir-srinagar/), with the return kept realistic. With only four days in Kashmir, most travellers choose between Sonamarg and Gulmarg; with six, you can do both and still spend a night in [Pahalgam](/kashmir-pahalgam/).',
        { tours: ['classic', 'family'] },
      ] },
    ],
    faqTitle: 'Sonamarg: questions travellers ask',
    faq: [
      ['Is it Sonamarg or Sonmarg?', 'Both spellings are used for the same place. Sonamarg is the official form; Sonmarg is common in speech and on signboards.'],
      ['Is Sonamarg worth visiting?', 'Yes, if you enjoy mountain scenery and do not mind a long day. It is the wildest-looking of the day trips from Srinagar, with the Thajiwas glacier a short walk or pony ride from the town.'],
      ['How far is Sonamarg from Srinagar?', 'About 80 km, usually 2 to 3 hours each way through Ganderbal and Kangan and the 6.5 km Sonamarg Tunnel.'],
      ['Is Sonamarg open in winter?', 'Since the tunnel opened in January 2025, the town can be reached on clear winter days. The road still closes after heavy snow, and the glacier trail and Zero Point stay shut in deep winter.'],
      ['Is the Thajiwas glacier trip included in the package?', 'Only if it is listed in your quotation. Ponies and local vehicles are hired on the spot at local rates, so we state clearly what is and is not included.'],
      ['What is Zero Point and can we go there?', 'Zero Point is a snow spot on the Zoji La road beyond Sonamarg. It can be reached only when that road is open, by local union vehicles from Sonamarg.'],
      ['Can we visit Sonamarg and Gulmarg on the same day?', 'No. They lie in different directions from Srinagar and each needs a full day.'],
    ],
    related: ['kashmir-gulmarg', 'kashmir-pahalgam', 'best-time-to-visit-kashmir'],
    plan: { title: ['Ready to', 'see Sonamarg?'], topic: 'Sonamarg' },
  }),
];

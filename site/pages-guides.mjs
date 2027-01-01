// Search-led guide pages (layout: plain). Content format: see the header of pages-dest.mjs.
// Climate figures are WMO/IMD normals 1991–2020 (see site/SEO.md). Do not round them differently
// on different pages.

const CHECKED = '29 December 2026';
const guide = (o) => ({ kind: 'Guide', layout: 'plain', updated: CHECKED, updatedIso: '2026-12-29', ...o });

export const guidePages = [
  guide({
    slug: 'kashmir-tour-packages', name: 'Kashmir tour packages', film: 13, noFilm: true,
    title: 'Kashmir Tour Packages from Srinagar by a Local Team',
    desc: 'Kashmir tour packages from a local team: 5 nights 6 days, honeymoon, family and group tours from Srinagar, compared by duration. Written quotes.',
    teaser: 'Every route we plan, compared by duration and travel style.',
    eyebrow: 'All tours · Travel Que Holidays',
    h1: 'Kashmir tour packages, *planned by people who live here*',
    lead: 'Travel Que Holidays is a travel company based in **Pattan, Kashmir**. We plan private Kashmir tour packages that start and end at **Srinagar airport**, for couples, families and groups. Choose a route below as a starting point; we adjust it to your dates and send **one written quotation** with the inclusions and exclusions listed.',
    cta: 'Get a free quote',
    facts: [['Start & end', 'Srinagar airport'], ['Typical length', '4 to 7 nights'], ['Travel style', 'Private, by road'], ['Reviews', '5.0★ from 157 on Google'], ['Price', 'Quote on request']],
    sections: [
      { id: 'tours', nav: 'Our tours', h: 'Four ways to *see Kashmir*', wide: true, blocks: [
        { tours: ['classic', 'honeymoon', 'family', 'group'] },
      ] },
      { id: 'compare', nav: 'By duration', h: 'Kashmir itineraries *by number of days*', blocks: [
        'How many days you have decides the route more than anything else. This is how we would use them.',
        { table: { head: ['Duration', 'Route', 'Suits'], rows: [
          ['3 nights / 4 days', 'Srinagar and Gulmarg, with one optional valley excursion. No hotel change every night.', 'A short break or a long weekend'],
          ['4 nights / 5 days', 'Srinagar, Gulmarg and either Sonamarg or a night in Pahalgam.', 'A first visit when time is tight'],
          ['5 nights / 6 days', 'Srinagar, Gulmarg, Sonamarg and a night in Pahalgam: the [Kashmir Classic](/kashmir-classic-5-nights-6-days/).', 'Most first-time visitors'],
          ['6 nights / 7 days', 'The Classic with an extra day for a valley stay, or an outing to Doodhpathri when access and conditions allow.', 'Families and slower travellers'],
          ['Tailored', 'Kashmir combined with Katra for a Vaishno Devi visit; the number of nights is agreed once your arrival point and plans are clear.', 'Pilgrimage and holiday together'],
        ], note: 'These are suggested shapes, not fixed departures. Every trip is private and quoted for your dates.' } },
      ] },
      { id: 'places', nav: 'Places covered', h: 'The places *on these routes*', blocks: [
        { links: [
          ['Srinagar & Dal Lake', '/kashmir-srinagar/', 'Shikara rides, houseboats, the Mughal gardens and the old city.'],
          ['Gulmarg', '/kashmir-gulmarg/', 'Mountain meadows, the gondola and winter snow.'],
          ['Pahalgam', '/kashmir-pahalgam/', 'Pine forest, the Lidder river, Aru and Betaab valleys.'],
          ['Sonamarg', '/kashmir-sonamarg/', 'The Sindh valley, the Thajiwas glacier and Zero Point.'],
        ] },
      ] },
      { id: 'why', nav: 'Why a local team', h: 'Why plan with *a team in Kashmir*', blocks: [
        { cards: [
          ['A Kashmir base', 'Our office is in Pattan, on the Baramulla–Srinagar road. You are planning with people in the valley, not a call centre elsewhere.', '01'],
          ['One clear quotation', 'Proposed stays, transport, meals, optional activities and exclusions are reviewed together, before you decide.', '02'],
          ['A pace that fits', 'Family needs, a couple’s trip or a large group: the route is built with time for breaks and the experiences you actually want.', '03'],
        ] },
        'Read what travellers say on our [reviews page](/reviews/), where all 157 Google reviews are shown as written, or learn more [about Travel Que](/about-us/).',
      ] },
      { id: 'cost', nav: 'What it costs', h: 'What decides the *cost of a Kashmir trip*', blocks: [
        'We do not print a single “starting from” price, because the same route can cost very different amounts. These are the things that move it, and the details to send us for an accurate figure.',
        { table: { head: ['Factor', 'Why it matters'], rows: [
          ['Travel dates', 'May–June, late December and the tulip weeks in spring cost more than quieter months.'],
          ['Hotel category', 'Standard, deluxe and premium properties, and whether you add a houseboat night.'],
          ['Number of travellers', 'A vehicle and a room shared by more people lowers the per-person price.'],
          ['Vehicle type', 'A sedan, a larger car or a tempo traveller for groups.'],
          ['Meal plan', 'Breakfast only, or breakfast and dinner.'],
          ['Optional activities', 'Gondola tickets, shikara rides, ponies and local union taxis are priced separately unless listed.'],
        ] } },
      ] },
      { id: 'booking', nav: 'How to book', h: 'How booking *works*', blocks: [
        { steps: [
          ['Tell us your plan', 'Share your dates, number of travellers, starting city and interests on WhatsApp, by phone or with the planner below.'],
          ['Review your quote', 'Compare the proposed route, stays, services and total price. Ask for any missing inclusion or exclusion to be clarified.'],
          ['Confirm on agreed terms', 'Check the actual advance, balance deadline and cancellation conditions in your written quotation before payment.'],
          ['Prepare for your journey', 'Confirm arrival details, your trip contact and any final changes before travelling.'],
        ] },
      ] },
    ],
    faqTitle: 'Kashmir tour packages: common questions',
    faq: [
      ['What is the price of a Kashmir tour package?', 'It depends on your dates, hotel category, vehicle, group size and chosen activities, so we quote each trip individually. Send those details and you receive a per-person price in one written quotation.'],
      ['How many days are needed for a Kashmir trip?', 'Five nights and six days cover Srinagar, Gulmarg, Sonamarg and Pahalgam comfortably. Three or four nights work for Srinagar and Gulmarg; seven nights allow a slower pace.'],
      ['Do your packages include flights?', 'No. Packages start and end at Srinagar airport. You book your own flights or train, and we plan around your arrival and departure times.'],
      ['Do you arrange Kashmir tour packages for couples and families?', 'Yes. See the [Kashmir honeymoon](/kashmir-honeymoon/) route for couples and [family holidays](/family-holidays/) for trips with children and senior citizens.'],
      ['Can you customise an itinerary?', 'Every trip is private, so the route, number of nights, hotel category and pace can all be changed. The published itineraries are starting points.'],
      ['Where is Travel Que Holidays located?', 'Our office is on NH1A, Baramulla–Srinagar Road, opposite the Industrial Training Institute, Pattan, Jammu & Kashmir 193121. Please call before visiting.'],
    ],
    related: ['kashmir-classic-5-nights-6-days', 'best-time-to-visit-kashmir', 'reviews'],
    plan: { title: ['Ready to', 'see Kashmir?'], topic: 'a Kashmir tour package' },
  }),

  guide({
    slug: 'best-time-to-visit-kashmir', name: 'Best time to visit Kashmir', film: 22,
    filmCap: 'The same Kashmir road in winter and in summer',
    title: 'Best Time to Visit Kashmir: Month-by-Month Guide',
    desc: 'The best time to visit Kashmir for snow, tulips, families and honeymoons, with month-by-month weather for Srinagar, Gulmarg and Pahalgam.',
    teaser: 'Snow, tulips or green valleys: a month-by-month guide with real temperatures.',
    eyebrow: 'Kashmir travel guide',
    h1: 'The best time to visit Kashmir, *month by month*',
    lead: 'There is no single best month; it depends on what you want to see. Come from **mid-December to February for snow**, **late March to April for tulips and blossom**, **May to June for green valleys** and warm days, and **September to October for autumn colour** and the clearest weather. The tables below give 30-year average temperatures for each month.',
    cta: 'Plan my dates',
    facts: [['For snow', 'Mid-December – February'], ['For tulips', 'Late March – mid-April'], ['For families', 'April – June'], ['Quietest', 'September – November'], ['Coldest spell', '21 December – 29 January']],
    sections: [
      { id: 'by-purpose', nav: 'By purpose', h: 'The best time, *by what you want*', blocks: [
        { table: { head: ['You want…', 'Best months', 'Good to know'], rows: [
          ['Snowfall', 'Mid-December – February', '[Gulmarg](/kashmir-gulmarg/) is the most dependable. Snow in Srinagar itself is possible but not reliable.'],
          ['Skiing', 'January – early March', 'The Gulmarg ski season usually opens in mid-December and runs into March.'],
          ['Tulips', 'Late March – mid-April', 'The Tulip Garden in [Srinagar](/kashmir-srinagar/) blooms for only three to four weeks; dates are announced each year.'],
          ['A family holiday', 'April – June', 'Warm days and everything open. Also the busiest and most expensive weeks.'],
          ['A honeymoon', 'December – February or September – October', 'Snow and quiet in winter; gold chinar trees and clear skies in autumn.'],
          ['Green meadows', 'May – September', '[Pahalgam](/kashmir-pahalgam/) and [Sonamarg](/kashmir-sonamarg/) are at their greenest.'],
          ['Fewer people and lower rates', 'September – November', 'October is the driest month of the year.'],
        ] } },
      ] },
      { id: 'months', nav: 'Month by month', h: 'Kashmir weather, *month by month*', wide: true, blocks: [
        { table: { caption: 'Average day high / night low in °C', head: ['Month', 'Srinagar', 'Gulmarg', 'Pahalgam', 'What it is like'], rows: [
          ['January', '7 / −2', '1 / −8', '5 / −6', 'The coldest month. Deep snow in Gulmarg, frozen edges on Dal Lake.'],
          ['February', '11 / 1', '2 / −6', '7 / −4', 'Heavy snowfalls in the mountains; good skiing.'],
          ['March', '16 / 4', '5 / −3', '13 / 0', 'The wettest month. Almond blossom; tulips begin late in the month.'],
          ['April', '21 / 8', '10 / 2', '18 / 3', 'Tulip season and spring showers. Snow melting off the meadows.'],
          ['May', '25 / 11', '16 / 6', '21 / 6', 'Warm days, green valleys. Peak family season begins.'],
          ['June', '29 / 15', '19 / 9', '24 / 9', 'Long summer days. Everything is open and busy.'],
          ['July', '30 / 18', '21 / 12', '26 / 13', 'The warmest month. Amarnath Yatra traffic on the Pahalgam and Sonamarg roads.'],
          ['August', '30 / 18', '21 / 12', '25 / 13', 'Warm with occasional rain. Meadows at their greenest.'],
          ['September', '28 / 13', '19 / 9', '24 / 9', 'Clear, mild and quieter. Apple harvest begins.'],
          ['October', '23 / 6', '14 / 4', '20 / 3', 'The driest month. Chinar trees turn; saffron flowers at Pampore late in the month.'],
          ['November', '16 / 1', '9 / −1', '13 / −1', 'Cold nights and bare trees. First snow possible in the mountains.'],
          ['December', '10 / −2', '5 / −5', '8 / −4', 'Winter sets in. Snow season starts in Gulmarg; Chillai Kalan begins on the 21st.'],
        ], note: 'Averages for 1991–2020 from India Meteorological Department stations, rounded to the nearest degree. They describe a typical year, not a forecast: any one year can be warmer, colder, wetter or snowier.' } },
      ] },
      { id: 'winter', nav: 'Winter', h: 'Kashmir in *December, January and February*', blocks: [
        'Winter is when Kashmir looks most like the photographs. **Chillai Kalan**, the forty coldest days, runs from 21 December to 29 January. Gulmarg is usually under deep snow, and since the Sonamarg Tunnel opened in January 2025, Sonamarg can be reached on clear days as well.',
        { ul: [
          'Expect day temperatures in single figures in Srinagar and below freezing at night.',
          'Flights and the Jammu–Srinagar highway can be delayed by snow or fog. Keep a spare day if you can.',
          'Hotels are heated in different ways; ask what heating your room has.',
          'Some high roads, the Thajiwas trail and Zero Point are closed under snow.',
        ] },
        { film: 23, cap: 'Fresh snow on the peaks', wide: true },
      ] },
      { id: 'spring', nav: 'Spring', h: 'Kashmir in *March and April*', blocks: [
        'Spring starts with almond blossom and ends with tulips. March is the wettest month, so pack for showers. By April the gardens are in flower, the days are mild and snow still lies high in Gulmarg and Sonamarg, which gives you both seasons in one trip.',
      ] },
      { id: 'summer', nav: 'Summer', h: 'Kashmir in *May, June, July and August*', blocks: [
        'Summer is the classic season: warm days in Srinagar, cool air in the mountains and every road and sight open. It is also when most of India is on holiday, so book early for May and June. In July and August the Amarnath Yatra brings traffic controls on the Pahalgam and Sonamarg routes; days there need a little more time.',
      ] },
      { id: 'autumn', nav: 'Autumn', h: 'Kashmir in *September, October and November*', blocks: [
        'Autumn is the season many return visitors choose. The crowds thin, the air clears and the chinar trees turn gold and red through October. Saffron flowers at Pampore in late October and early November. By late November the nights are cold and the first snow can arrive in the mountains.',
        { film: 13, cap: 'A chinar tree by the saffron fields of Pampore', wide: true },
      ] },
      { id: 'wear', nav: 'What to wear', h: 'What to wear in *Kashmir*', blocks: [
        { table: { head: ['Season', 'Pack'], rows: [
          ['Winter (Dec – Feb)', 'Thermal layers, a heavy jacket, gloves, a woollen cap, warm socks and waterproof shoes with grip. Snow boots can be hired at Gulmarg.'],
          ['Spring (Mar – Apr)', 'A warm jacket, a light sweater and a rain layer or umbrella.'],
          ['Summer (May – Aug)', 'Cotton clothes for Srinagar, plus a light jacket for Gulmarg, Sonamarg and evenings.'],
          ['Autumn (Sep – Nov)', 'Layers: light during the day, a warm jacket for mornings and nights.'],
        ], note: 'Sunglasses and sunscreen are useful all year; snow glare is strong in winter. Modest clothing is appreciated at shrines and in the old city.' } },
      ] },
    ],
    faqTitle: 'Best time to visit Kashmir: common questions',
    faq: [
      ['Which is the best month to visit Kashmir?', 'For most first-time visitors, April, May, September and October offer the best mix of weather and open roads. For snow, choose January or February.'],
      ['What is the best time to visit Kashmir for snowfall?', 'Mid-December to February. Gulmarg is the most reliable place for snow; Sonamarg is also reachable in winter on clear days. Snow on a specific date is never guaranteed.'],
      ['When does the Tulip Garden open in Srinagar?', 'Usually from late March to mid-April, for three to four weeks. The opening date is announced each year according to the weather.'],
      ['What is the best time to visit Kashmir with family?', 'April to June for warm weather and open sights, or late December and January for a snow holiday. Avoid stacking long drives on consecutive days with children or seniors.'],
      ['Is Kashmir worth visiting in December?', 'Yes, for a winter holiday. Early December can still be dry; snow becomes more likely from the middle of the month, especially in Gulmarg.'],
      ['Is July and August a good time to visit Kashmir?', 'The weather is warm and the valleys are green. The Amarnath Yatra runs in these weeks, so the Pahalgam and Sonamarg roads are busier and have traffic controls.'],
      ['How cold does Kashmir get in winter?', 'On average, January days reach about 7°C in Srinagar and 1°C in Gulmarg, with nights around −2°C and −8°C. Cold spells can go well below that.'],
    ],
    related: ['kashmir-in-winter', 'kashmir-tour-packages', 'kashmir-gulmarg'],
    plan: { title: ['Tell us', 'your dates'], topic: 'a Kashmir trip' },
  }),

  guide({
    slug: 'kashmir-in-winter', name: 'Kashmir in winter', film: 23,
    filmCap: 'Fresh powder, Gulmarg',
    title: 'Kashmir in December, January & February: Winter Guide',
    desc: 'Kashmir in December, January and February: where the snow is, real temperatures, Chillai Kalan, what is open in winter, what to wear and a sample itinerary.',
    teaser: 'December to February: where the snow is, what is open and what to wear.',
    eyebrow: 'Kashmir travel guide · winter',
    h1: 'Kashmir in winter: *December, January and February*',
    lead: 'Winter is when Kashmir looks most like the photographs, and it needs a little more planning than summer. **Gulmarg** is the most dependable place for snow from **mid-December to March**; **Srinagar** gets snow in some weeks and not others; and since January 2025 **Sonamarg** can be reached through its new tunnel on clear days. Here is what each month is like and how to plan around the weather.',
    cta: 'Plan my winter trip',
    facts: [['Snow most likely', 'Gulmarg, mid-Dec – Mar'], ['Coldest spell', 'Chillai Kalan, 21 Dec – 29 Jan'], ['Srinagar in January', '7°C day / −2°C night'], ['Gulmarg in January', '1°C day / −8°C night'], ['Plan', '5–6 nights, one spare day']],
    sections: [
      { id: 'months', nav: 'Month by month', h: 'December, January and February, *month by month*', blocks: [
        { table: { caption: 'Average day high / night low in °C', head: ['Month', 'Srinagar', 'Gulmarg', 'Pahalgam', 'What it is like'], rows: [
          ['December', '10 / −2', '5 / −5', '8 / −4', 'One of the driest months in Srinagar. Snow usually builds in Gulmarg from the middle of the month; Chillai Kalan begins on the 21st.'],
          ['January', '7 / −2', '1 / −8', '5 / −6', 'The coldest month and the most reliable for deep snow in Gulmarg. Edges of Dal Lake can freeze in cold spells.'],
          ['February', '11 / 1', '2 / −6', '7 / −4', 'The heaviest winter snowfalls in the mountains, good skiing and slightly longer days.'],
        ], note: 'Averages for 1991–2020 from India Meteorological Department stations, rounded. Any one winter can be much snowier or much drier.' } },
        { h3: 'Kashmir in December' },
        'Early December can be cold and dry, with bare chinar trees and clear skies. The snow season in [Gulmarg](/kashmir-gulmarg/) normally starts in the middle of the month, so a trip in the last two weeks gives you the best chance of white meadows. Christmas and New Year are the busiest winter weeks; book flights and rooms early for them.',
        { h3: 'Kashmir in January' },
        'January sits inside **Chillai Kalan**, the forty coldest days of the Kashmiri winter. It is the month most likely to give you deep snow in Gulmarg and snowy roads across the valley. It is also the month when flights and the highway are most often delayed by snow or fog, so keep one spare day in your plan.',
        { h3: 'Kashmir in February' },
        'February brings the heaviest snowfalls in the mountains and some of the best skiing of the season. Days start to lengthen, Srinagar is a little milder, and the crowds of the holiday weeks have gone.',
      ] },
      { id: 'where', nav: 'Where the snow is', h: 'Where to find *snow in Kashmir*', blocks: [
        { cards: [
          ['Gulmarg', 'The most dependable snow in the valley from mid-December to March, with the gondola, sledging and ski slopes. About 50 km from Srinagar.', 'Most reliable'],
          ['Sonamarg', 'Reachable on clear winter days through the 6.5 km Sonamarg Tunnel, open since January 2025. The Thajiwas trail and Zero Point stay closed under snow.', 'Weather-dependent'],
          ['Pahalgam', 'Snow in the valley and very cold nights. The town is usually reachable; the side valleys and the road can be affected after heavy falls.', 'Quiet'],
          ['Srinagar', 'Snow in the city comes in some weeks and not others, mostly from late December to February. The lake and the gardens in frost are beautiful either way.', 'Not guaranteed'],
        ] },
        { note: 'Snow on a particular date is never guaranteed. If snow is the reason for your trip, tell us, and ask whether the Gulmarg day can be kept flexible around the forecast.', label: 'Honest answer' },
      ] },
      { id: 'open', nav: 'What is open', h: 'What is open, *and what closes*, in winter', blocks: [
        { cols: [
          ['Usually open', ['Srinagar: the lake, shikara rides, the old city and markets', 'Gulmarg: the meadow, Gondola Phase 1 and the ski slopes, weather permitting', 'Sonamarg town on clear days, through the tunnel', 'Pahalgam town, when the road is clear']],
          ['Often closed or limited', ['Gondola Phase 2, on windy or cloudy days', 'The Thajiwas glacier trail and Zero Point beyond Sonamarg', 'The Zoji La pass towards Ladakh', 'Some side valleys and hotels around Pahalgam']],
        ] },
        'Roads can close for a day or more after heavy snow. On those days the safest plan is a Srinagar day, and it is worth agreeing that alternative with us before you travel.',
      ] },
      { id: 'itinerary', nav: 'Sample itinerary', h: 'A sample *winter itinerary*, five nights', blocks: [
        { days: [
          { title: 'Arrive in Srinagar', text: 'Airport transfer and a warm evening. A short shikara ride if the weather is kind.', tags: ['Night in Srinagar'] },
          { title: 'Gulmarg in the snow', text: 'A full day in the snow: Gondola Phase 1, sledging or a first ski lesson. After fresh snowfall, the last climb from Tangmarg may need chains or a local four-wheel-drive vehicle.', tags: ['About 50 km each way', 'Gondola optional'] },
          { title: 'Sonamarg or a Srinagar day', text: 'If the road is open, Sonamarg through the tunnel for the snowbound valley. If not, the Mughal gardens in frost and the old city.', tags: ['Decided on the day'] },
          { title: 'To Pahalgam', text: 'The drive south through the winter valley, then an afternoon by the Lidder river.', tags: ['About 90 km', 'Night in Pahalgam'] },
          { title: 'Back to Srinagar', text: 'A slow morning in the valley and the return drive, with time for shopping for shawls and dry fruit.', tags: ['Night in Srinagar'] },
          { title: 'Departure', text: 'Leave extra time for the airport in winter; fog and snow can slow the roads.', tags: ['Airport transfer'] },
        ] },
        'This follows the shape of the [Kashmir Classic](/kashmir-classic-5-nights-6-days/), adjusted for winter. Couples often prefer a night in Gulmarg itself; see the [honeymoon route](/kashmir-honeymoon/).',
      ] },
      { id: 'wear', nav: 'What to wear', h: 'What to wear in *Kashmir in winter*', blocks: [
        { ul: [
          '**Thermal base layers** for top and legs, worn every day.',
          '**A heavy jacket** that blocks wind, plus a fleece or sweater underneath.',
          '**Gloves, a woollen cap and a scarf.** Fingers and ears feel the cold first in Gulmarg.',
          '**Waterproof shoes with grip** and warm socks. Snow boots and long coats can be hired at Gulmarg.',
          '**Sunglasses and sunscreen.** Snow glare is strong, even on cold days.',
          '**Medicines in your hand luggage**, in case a flight is delayed.',
        ] },
      ] },
      { id: 'tips', nav: 'Winter tips', h: 'Six things to know *before a winter trip*', blocks: [
        { ol: [
          'Keep one spare day. Snow and fog delay flights and close roads more often than in any other season.',
          'Ask what heating your room has. Hotels heat rooms in different ways, and some charge for it separately.',
          'Start early. Light fades by late afternoon, and roads are icier after dark.',
          'Carry cash. Card machines are less common in the mountain resorts, and ponies, sledges and local taxis are paid on the spot.',
          'Do not count on Phase 2 of the gondola. It closes often in wind and cloud; Phase 1 still makes a full day.',
          'Take a doctor’s advice first if anyone in your group has a heart or breathing condition; cold and altitude add strain.',
        ] },
      ] },
    ],
    faqTitle: 'Kashmir in winter: common questions',
    faq: [
      ['Is December a good time to visit Kashmir?', 'Yes, especially in the second half of the month, when the snow season in Gulmarg usually begins. Early December is often cold and dry. Christmas and New Year are the busiest weeks.'],
      ['When does it snow in Kashmir?', 'In the mountains, mainly from mid-December to March, with January and February the most reliable. Snow in Srinagar itself comes in some weeks and not others, mostly from late December to February.'],
      ['How cold is Kashmir in January?', 'On average about 7°C by day and −2°C at night in Srinagar, and about 1°C by day and −8°C at night in Gulmarg. Cold spells can go well below that.'],
      ['What is Chillai Kalan?', 'The forty coldest days of the Kashmiri winter, from 21 December to 29 January, when snow and freezing nights are most likely.'],
      ['Can we visit Sonamarg in winter?', 'Since the Sonamarg Tunnel opened in January 2025, the town can be reached on clear winter days. The road still closes after heavy snow, and the Thajiwas trail and Zero Point stay closed.'],
      ['Is Kashmir in winter suitable for children and senior citizens?', 'Many families travel in winter. Keep the days short, dress in layers and plan indoor rest. For any medical condition, take a doctor’s advice before travelling to the cold and the altitude.'],
    ],
    related: ['kashmir-gulmarg', 'best-time-to-visit-kashmir', 'kashmir-honeymoon'],
    plan: { title: ['Plan your', 'winter trip'], topic: 'a winter trip to Kashmir' },
  }),
  guide({
    slug: 'kashmir-travel-guide', name: 'Kashmir travel guide', film: 21, noFilm: true,
    title: 'Kashmir Travel Guide: Days, Routes, Taxis, What to Pack',
    desc: 'A practical Kashmir travel guide from a local team: how to reach, how many days, distances from Srinagar, local taxi rules and what to pack.',
    teaser: 'How to reach, how many days, distances, local taxi rules and what to pack.',
    eyebrow: 'Kashmir travel guide',
    h1: 'Kashmir travel guide: *what to know before you book*',
    lead: 'A first trip to Kashmir raises the same practical questions every time: **how to get there, how many days to keep, how far the places are from each other** and what the extra costs on the ground will be. These are the plain answers, from a team that lives in the valley.',
    cta: 'Ask us anything',
    facts: [['Fly into', 'Srinagar (SXR)'], ['First trip', '5 nights / 6 days'], ['Base', 'Srinagar'], ['Travel', 'Private vehicle, by road'], ['Carry', 'ID, cash, warm layers']],
    sections: [
      { id: 'reach', nav: 'How to reach', h: 'How to *reach Kashmir*', blocks: [
        { ul: [
          '**By air.** Srinagar International Airport (SXR) has direct flights from Delhi and several other Indian cities. This is how most visitors arrive.',
          '**By train and road.** Jammu Tawi and Katra are the long-established railheads, followed by a full-day mountain drive to Srinagar. Rail services into the valley have been expanding, so check current trains for your dates.',
          '**By road.** The Jammu–Srinagar national highway is the main route. It can close after heavy rain or snow.',
        ] },
        'Tell us your flight or train times before the itinerary is prepared, so the first and last days are planned around them.',
      ] },
      { id: 'days', nav: 'How many days', h: 'How many days *for a Kashmir trip?*', blocks: [
        { table: { head: ['Nights', 'What fits'], rows: [
          ['3', '[Srinagar](/kashmir-srinagar/) and a day trip to [Gulmarg](/kashmir-gulmarg/).'],
          ['4', 'Srinagar, Gulmarg and either [Sonamarg](/kashmir-sonamarg/) or a night in [Pahalgam](/kashmir-pahalgam/).'],
          ['5', 'All four places: the [Kashmir Classic](/kashmir-classic-5-nights-6-days/). The usual choice for a first visit.'],
          ['6–7', 'The same route with a second night in Pahalgam or a night in Gulmarg.'],
        ] } },
      ] },
      { id: 'distances', nav: 'Distances', h: 'Distances *from Srinagar*', blocks: [
        { table: { head: ['To', 'Distance', 'Drive', 'Altitude', 'Plan as'], rows: [
          ['[Gulmarg](/kashmir-gulmarg/)', 'About 50 km', '1.5–2 hours', '2,650 m', 'Day trip or one night'],
          ['[Sonamarg](/kashmir-sonamarg/)', 'About 80 km', '2–3 hours', 'About 2,730 m', 'Day trip'],
          ['[Pahalgam](/kashmir-pahalgam/)', 'About 90 km', '2.5–3 hours', '2,130 m', 'One or two nights'],
        ], note: 'Drive times are for normal conditions. Snow, traffic controls and the pilgrimage season can add to them. Gulmarg, Sonamarg and Pahalgam lie in three different directions from Srinagar.' } },
      ] },
      { id: 'taxis', nav: 'Local taxi rules', h: 'Local taxi unions: *the extra cost to expect*', blocks: [
        'This is the question that causes the most confusion, so here it is plainly. Your tour vehicle takes you between towns and to your hotels. Inside some resort areas, onward sightseeing is reserved for vehicles and ponies of the local union.',
        { table: { head: ['Place', 'What your own vehicle does', 'What needs a local vehicle'], rows: [
          ['Pahalgam', 'Brings you to town and your hotel', 'Aru Valley, Betaab Valley and Chandanwari'],
          ['Sonamarg', 'Brings you to the town', 'Zero Point on the Zoji La road; ponies for Thajiwas'],
          ['Gulmarg', 'Brings you up, or to Tangmarg after heavy snow', 'Some local movement in winter; ponies and sledges'],
        ] } },
        'Union rates are set locally and charged per vehicle. In your quotation we say clearly whether these are included or paid directly on the day.',
      ] },
      { id: 'practical', nav: 'Practical points', h: 'Practical points *first-timers ask about*', blocks: [
        { cards: [
          ['Mobile networks', 'Prepaid SIM cards from other Indian states generally do not work in Jammu & Kashmir; postpaid connections do. Check with your operator before travelling.', 'Connectivity'],
          ['Cash and cards', 'ATMs and card payments are common in Srinagar and scarcer in the mountain resorts. Carry cash for ponies, local taxis and small purchases.', 'Money'],
          ['Identification', 'Carry a government photo ID for every traveller. Hotels and checkpoints ask for it.', 'Documents'],
          ['Altitude', 'Srinagar and Pahalgam are moderate. Gulmarg is higher, and the top of the gondola is close to 4,000 m. Take it slowly and seek medical advice for existing conditions.', 'Health'],
          ['Food', 'Vegetarian food is widely available. Tell us about dietary needs so they can be passed to the hotels.', 'Meals'],
          ['Respect', 'Dress modestly at shrines and in the old city, and ask before photographing people.', 'Local custom'],
        ] },
      ] },
      { id: 'changes', nav: 'When plans change', h: 'Weather, roads and *changing plans*', blocks: [
        'Kashmir is a mountain region, and plans bend to the weather. Roads can close after snow or rain, the upper gondola often stops for wind, and the administration sometimes closes or reopens tourist spots at short notice.',
        'A sensible itinerary has slack in it: no distant excursion on the day of your flight, and an agreed alternative for the days most exposed to the weather. Before you confirm, ask how a delay or a revised route would be handled under your booking conditions.',
      ] },
      { id: 'more', nav: 'Read next', h: 'Read *next*', blocks: [
        { links: [
          ['Best time to visit Kashmir', '/best-time-to-visit-kashmir/', 'Month-by-month weather and what to wear.'],
          ['Kashmir tour packages', '/kashmir-tour-packages/', 'Our routes compared by duration and travel style.'],
          ['Reviews', '/reviews/', 'All 157 Google reviews, as written.'],
        ] },
      ] },
    ],
    faqTitle: 'Kashmir travel: common questions',
    faq: [
      ['How many days are enough for Kashmir?', 'Five nights and six days are enough for Srinagar, Gulmarg, Sonamarg and Pahalgam. With three or four nights, plan Srinagar with one or two day trips.'],
      ['Which airport is nearest to Kashmir’s tourist places?', 'Srinagar International Airport (SXR). It is about 12 km from the city centre, and all the main routes start from Srinagar.'],
      ['Will my mobile phone work in Kashmir?', 'Postpaid connections generally work; prepaid SIMs issued in other states generally do not. Confirm with your operator before you travel.'],
      ['Why do we have to hire a local taxi in Pahalgam?', 'Sightseeing to Aru, Betaab and Chandanwari is reserved for Pahalgam taxi union vehicles. It applies to all visitors. Your quotation states whether the cost is included.'],
      ['What should I pack for Kashmir?', 'Layers in every season. In winter add thermals, a heavy jacket, gloves, a cap and shoes with grip. In summer, cottons plus a light jacket for the mountains.'],
      ['Do Indian citizens need a permit to visit Kashmir?', 'No permit is needed for Srinagar, Gulmarg, Pahalgam or Sonamarg. Carry a government photo ID.'],
    ],
    related: ['best-time-to-visit-kashmir', 'kashmir-tour-packages', 'kashmir-srinagar'],
    plan: { title: ['Have a', 'question?'], topic: 'a Kashmir trip' },
  }),
];

// Tour pages (layout: tour). Content format: see the header of pages-dest.mjs.
// Itineraries are the ones published on travelqueholidays.com (snapshot Nov 2026). They are
// SUGGESTED routes: nothing here is a promise of a hotel, a price or an inclusion.

const CHECKED = '29 December 2026';
const tour = (o) => ({ kind: 'Tour', layout: 'tour', parent: 'kashmir-tour-packages', updated: CHECKED, ...o });

const TIERS = { cards: [
  ['Standard', 'A comfortable base and a route that works within your budget. Ask about room facilities, location, meals and the cost of any houseboat night.', 'Stay style'],
  ['Deluxe', 'Compare the proposed hotel category, room type and transport with the Standard quote. A category label alone does not identify the property.', 'Stay style'],
  ['Premium', 'Preferred locations, upgraded rooms and individual experiences. Exact property names and every special inclusion appear in the final quotation.', 'Stay style'],
] };

const COVER = { cols: [
  ['Confirm as inclusions', ['Accommodation nights, property or category, and room sharing', 'Meal plan and any specified special meals', 'Arrival and departure transfers, vehicle type and sightseeing route', 'Shikara ride or other activity, only if specifically listed', 'Driver allowance, parking, tolls and applicable taxes', 'Trip contact and support arrangements']],
  ['Check separately', ['Flights and train tickets', 'Gondola tickets, ponies, sledges and other optional activities', 'Local union taxis in Pahalgam, Sonamarg and Gulmarg', 'Entry tickets and meals not listed', 'Insurance, personal expenses, laundry and tips']],
], note2: 'These are the points to check in your quotation, not a promise that every listed service is included. Rates depend on dates, occupancy, property availability, transport and selected activities. Child and group rates are quoted separately.' };

const BOOKING = { steps: [
  ['Tell us your plan', 'Share your dates, number of travellers, starting city and interests on WhatsApp, by phone or with the planner below.'],
  ['Review your quote', 'Compare the proposed route, stays, services and total price. Ask for any missing inclusion or exclusion to be clarified in writing.'],
  ['Confirm on agreed terms', 'Check the actual advance, the balance deadline and the cancellation conditions in your written quotation before you pay.'],
  ['Prepare for the journey', 'Confirm arrival details, your trip contact and any final changes before travelling. Keep the agreed itinerary with you.'],
] };

const FAQ = {
  hotels: ['Which hotels and houseboats do you use?', 'Your quotation identifies the proposed property or category, room type, nights and meal plan. Ask about houseboat facilities and any upgrade cost before confirming. Properties are selected around your dates and availability; a sample itinerary does not guarantee a particular name.'],
  included: ['Are meals, transfers and activities included?', 'Only the services listed in your written quotation are included. Ask for airport transfers, meals, local taxis, entry tickets, shikara rides and gondola tickets to be itemised. Optional activities and personal expenses may be extra.'],
  pace: ['Can families and senior citizens travel at a slower pace?', 'Yes. Share walking comfort, room access needs and preferred breaks before the route is prepared. We can discuss shorter outings and fewer hotel changes. Suitability for any medical condition needs separate professional advice.'],
  payment: ['What is the payment and cancellation process?', 'Ask for the actual advance, accepted payment method, balance deadline, supplier cancellation charges and refund process in writing before paying. We do not publish a deposit percentage or a refund timeline that has not been confirmed for your booking.'],
  price: ['What does this Kashmir package cost?', 'We quote each trip individually, because the price depends on your dates, hotel category, vehicle, number of travellers and the activities you choose. Send those details and you receive a per-person price in one written quotation, with inclusions and exclusions listed.'],
  flights: ['Are flights included?', 'No. Our packages begin and end at Srinagar airport. You book your own flights or train, and we plan the first and last day around your arrival and departure times.'],
};

export const tourPages = [
  tour({
    slug: 'kashmir-classic-5-nights-6-days', name: 'Kashmir Classic', film: 18,
    title: 'Kashmir 5 Nights 6 Days Package: Itinerary from Srinagar',
    desc: 'Kashmir 5 nights 6 days package with a day-by-day itinerary from Srinagar: Dal Lake, Gulmarg, Sonamarg and a night in Pahalgam. What to check in your quote. Price on request.',
    teaser: 'Srinagar, Gulmarg, Sonamarg and Pahalgam in six days: the first-timer’s route.',
    eyebrow: 'Kashmir tour package · 5 nights / 6 days',
    h1: 'Kashmir 5 nights 6 days package: *the Kashmir Classic*',
    lead: 'Six days is the length most first-time visitors choose, and this is the route we suggest for it: **four nights in Srinagar and one in Pahalgam**, with full-day trips to **Gulmarg** and **Sonamarg**. It covers the four places people most want to see without a hotel change every night. Use it as a starting point; your final route is confirmed in a written quotation for your dates.',
    cta: 'Get this package quote',
    card: [['Duration', '5 nights / 6 days'], ['Route', 'Srinagar · Gulmarg · Sonamarg · Pahalgam'], ['Starts & ends', 'Srinagar airport'], ['Hotel changes', 'Two']],
    facts: [['Duration', '5 nights / 6 days'], ['Nights', 'Srinagar 4 · Pahalgam 1'], ['Starts & ends', 'Srinagar airport'], ['Good for', 'First visits, couples, families'], ['Price', 'Quote on request']],
    sections: [
      { id: 'overview', nav: 'Overview', h: 'Six days, four valleys, *one sensible order*', blocks: [
        'The Kashmir Classic is built around a simple idea: stay put where you can. [Srinagar](/kashmir-srinagar/) is the base for the first three nights, so [Gulmarg](/kashmir-gulmarg/) and [Sonamarg](/kashmir-sonamarg/) are day trips with no packing. Only then do you move, to [Pahalgam](/kashmir-pahalgam/), for a night in the valley before returning to Srinagar for your flight.',
        { ul: [
          'Lake time and local sightseeing in Srinagar, at the start and the end',
          'A full day each for Gulmarg and Sonamarg, in different directions from the city',
          'A night by the Lidder river in Pahalgam, with the side valleys the next morning',
          'A final morning kept free for your flight, with no distant excursion before departure',
        ] },
        { note: 'This is a suggested itinerary. Weather, road access and local restrictions can change the order of days. Any revised plan and its cost are explained to you before you confirm.' },
      ] },
      { id: 'itinerary', nav: 'Day by day', h: 'Kashmir 5 nights 6 days itinerary, *day by day*', blocks: [
        { days: [
          { title: 'Arrival in Srinagar', text: 'Your airport transfer is planned around your arrival time. Settle into your hotel or chosen houseboat, then take a relaxed first look at Dal Lake. A shikara ride or a garden visit can be added if your flight lands early enough.', tags: ['Airport transfer', 'Hotel or houseboat', 'Dal Lake'] },
          { title: 'Gulmarg day excursion', text: 'A full day for the drive to Gulmarg, about 50 km from Srinagar, and its meadows and mountain setting. Gondola tickets and local activities are optional, subject to availability and arranged separately unless they are explicitly included. Return to Srinagar for the night.', tags: ['About 50 km each way', 'Gondola optional', 'Night in Srinagar'] },
          { title: 'Sonamarg and the Sindh valley', text: 'Travel about 80 km up the Sindh valley to Sonamarg for mountain scenery and time outdoors. A visit towards the Thajiwas glacier depends on access and local arrangements. The return to Srinagar is kept realistic, without unrelated extra stops.', tags: ['About 80 km each way', 'Thajiwas, subject to access', 'Night in Srinagar'] },
          { title: 'Srinagar to Pahalgam', text: 'Move to Pahalgam, about 90 km, with breaks along the route where practical. Seasonal saffron-field views or a heritage stop can be discussed. Check in and leave the afternoon for the Lidder valley, without a rushed sightseeing list.', tags: ['About 90 km', 'Saffron fields in season', 'Night in Pahalgam'] },
          { title: 'Pahalgam valleys, back to Srinagar', text: 'Betaab Valley, Aru and Chandanwari are discussed according to road conditions, what is open and your priorities. These outings use local union taxis, and the arrangement and charges are specified. Return to Srinagar for the final night.', tags: ['Aru & Betaab', 'Local union taxi', 'Night in Srinagar'] },
          { title: 'Departure from Srinagar', text: 'The final morning is kept around your flight. The airport reporting time, hotel departure and transfer are confirmed in advance.', tags: ['Airport transfer', 'No rushed excursion'] },
        ] },
        { film: 21, cap: 'The winter road towards the mountains', wide: true },
      ] },
      { id: 'who', nav: 'Who it suits', h: 'Is six days *enough for Kashmir?*', blocks: [
        'For a first visit, yes. Six days is the shortest trip that fits Srinagar, Gulmarg, Sonamarg and a night in Pahalgam at a comfortable pace. With four days you would choose two of the three mountain areas; with seven or eight you can add a second night in Pahalgam or Gulmarg.',
        { table: { head: ['You are…', 'How we would adjust it'], rows: [
          ['A couple', 'Keep the route, slow the pace, consider one houseboat night. See the [Kashmir honeymoon](/kashmir-honeymoon/) version.'],
          ['A family with children or seniors', 'Fewer early starts and possibly two nights in Pahalgam in place of one long day. See [family holidays](/family-holidays/).'],
          ['A group of ten or more', 'Same route with rooming, vehicles and meals planned together. See [group tours](/group-holidays/).'],
          ['Short of time', 'Drop Sonamarg or Pahalgam and make it three or four nights.'],
        ] } },
      ] },
      { id: 'stay', nav: 'Stay style', h: 'Choose your stay and *travel style*', blocks: [
        'The same route can be quoted at different levels. Tell us the number of adults, children and rooms, with any accessibility or dietary requests, so the vehicle, luggage space and meals suit the whole party.',
        TIERS,
      ] },
      { id: 'quote', nav: 'Your quote', h: 'Know what *your quote covers*', blocks: [COVER] },
      { id: 'season', nav: 'When to go', h: 'The best months for *this route*', blocks: [
        'The Classic works in every season, but the experience changes. **April to June** and **September to October** give the easiest roads and the widest choice of open sights. **December to February** is the snow season: Gulmarg is at its best, Sonamarg depends on the day’s road conditions, and the side valleys at Pahalgam may be limited.',
        'For a month-by-month view, read [the best time to visit Kashmir](/best-time-to-visit-kashmir/).',
      ] },
      { id: 'booking', nav: 'How to book', h: 'How booking *works*', blocks: [BOOKING] },
    ],
    faqTitle: 'Kashmir Classic: asked before booking',
    faq: [
      FAQ.price,
      ['Is 5 nights and 6 days enough for Kashmir?', 'Yes for a first visit. It covers Srinagar, Gulmarg, Sonamarg and a night in Pahalgam without changing hotels every day. Add a night or two if you want a slower pace.'],
      ['Can this itinerary start from Jammu or Katra?', 'The published route starts and ends at Srinagar airport. A start from Jammu or Katra adds a long road day in each direction, so the number of nights is agreed once your arrival point is clear.'],
      FAQ.flights, FAQ.hotels, FAQ.included, FAQ.pace, FAQ.payment,
    ],
    related: ['kashmir-honeymoon', 'family-holidays', 'kashmir-srinagar'],
    plan: { title: ['Plan your', 'Kashmir Classic'], topic: 'Kashmir Classic (5 nights / 6 days)', type: 'Family' },
  }),

  tour({
    slug: 'kashmir-honeymoon', name: 'Kashmir Honeymoon', film: 0,
    title: 'Kashmir Honeymoon Package: 5 Nights 6 Days for Couples',
    desc: 'Kashmir honeymoon package for couples: 5 nights 6 days through Srinagar, Gulmarg and Pahalgam with a houseboat option and a slower pace. Personal touches quoted individually.',
    teaser: 'The same valleys at a slower rhythm for two, with a houseboat option.',
    eyebrow: 'Kashmir tour package for couples · 5 nights / 6 days',
    h1: 'Kashmir honeymoon package: *a slower rhythm for two*',
    lead: 'A honeymoon in Kashmir should not feel like a sightseeing schedule. This **5 nights / 6 days** route for couples keeps to **Srinagar, Gulmarg and Pahalgam**, leaves the evenings open and treats a houseboat night, a private shikara ride or a special dinner as choices you make, each **quoted individually** so nothing is assumed.',
    cta: 'Get a honeymoon quote',
    card: [['Duration', '5 nights / 6 days'], ['Route', 'Srinagar · Gulmarg · Pahalgam'], ['Houseboat', 'Optional night'], ['Pace', 'Unhurried']],
    facts: [['Duration', '5 nights / 6 days'], ['Route', 'Srinagar · Gulmarg · Pahalgam'], ['Houseboat', 'Optional night on the lake'], ['Good for', 'Honeymoons, anniversaries'], ['Price', 'Quote on request']],
    sections: [
      { id: 'overview', nav: 'Overview', h: 'Fewer stops, *longer evenings*', blocks: [
        'On a honeymoon, the best moments are rarely the ones on the list: a late shikara ride, a morning with nowhere to be, the river outside the room in [Pahalgam](/kashmir-pahalgam/). This route is designed to leave room for those.',
        'It drops the long day to Sonamarg from the standard six-day plan and gives that time back to you. If you would still like to see it, we can add it; the [Kashmir Classic](/kashmir-classic-5-nights-6-days/) shows how.',
        { note: 'A “honeymoon package” label does not automatically include a candlelight dinner, room decoration, a houseboat or a private shikara. Each is an optional request, confirmed and priced in your written quote.' },
      ] },
      { id: 'itinerary', nav: 'Day by day', h: 'Kashmir honeymoon itinerary, *day by day*', blocks: [
        { days: [
          { title: 'A gentle Srinagar welcome', text: 'Start with a private transfer if selected in your quote. Choose a hotel or a houseboat night, and leave your first evening open for time by the lake.', tags: ['Private transfer option', 'Hotel or houseboat', 'Open evening'] },
          { title: 'Dal Lake and Srinagar', text: 'A private shikara ride, garden visits and time in the city. The houseboat category, room facilities, ride duration and any special meal are confirmed individually.', tags: ['Private shikara', 'Mughal gardens', 'City time'] },
          { title: 'Gulmarg scenery', text: 'A dedicated mountain day without a long list of extra stops. Gondola tickets depend on availability and are not automatically included. If the mountain matters to you both, ask about spending this night in Gulmarg.', tags: ['Mountain day', 'Gondola optional'] },
          { title: 'Pahalgam valley stay', text: 'Travel to Pahalgam for a change of setting. Choose a comfortable property and allow an unhurried afternoon. Room upgrades and special decorations are optional requests.', tags: ['Lidder valley', 'Unhurried afternoon', 'Upgrades on request'] },
          { title: 'Your preferred valley outing', text: 'Choose an accessible local valley visit, or a quieter morning together, before returning to Srinagar. Local taxi costs are listed clearly.', tags: ['Aru or Betaab', 'Or a slow morning'] },
          { title: 'Homeward journey', text: 'The morning stays centred on your flight and transfer. Before you leave, check that every experience you selected appeared in the written quote and was delivered.', tags: ['Airport transfer'] },
        ] },
        { film: 19, cap: 'At the Drung waterfall near Gulmarg', wide: true },
      ] },
      { id: 'touches', nav: 'Personal touches', h: 'Personal touches, *priced one by one*', blocks: [
        'Tell us which of these matter and we will quote them as separate lines, so you can keep the ones you want and drop the rest.',
        { cards: [
          ['A houseboat night', 'One night on Dal or Nigeen Lake. Boats differ widely, so we confirm the category and facilities of the actual boat.', 'Optional'],
          ['A private shikara', 'Your own boat at sunset or early morning, with the duration stated in advance.', 'Optional'],
          ['A special dinner', 'A candlelight or private dinner where the property offers one. Availability depends on the hotel.', 'Optional'],
          ['Room decoration & upgrades', 'Flowers, a cake or a better room category on request, subject to the property.', 'Optional'],
        ] },
      ] },
      { id: 'season', nav: 'When to go', h: 'Best time to visit Kashmir *for a honeymoon*', blocks: [
        { table: { head: ['If you want…', 'Come in', 'Why'], rows: [
          ['Snow', 'Mid-December – February', 'Gulmarg under deep snow, quiet Srinagar, cold clear nights.'],
          ['Flowers and tulips', 'Late March – April', 'Almond blossom, then the Tulip Garden for three to four weeks.'],
          ['Green valleys', 'May – June', 'Warm days, long evenings on the lake, everything open.'],
          ['Autumn colour and fewer people', 'September – October', 'Chinar trees turning gold, the driest and clearest weather of the year.'],
        ], note: 'December to February and the tulip weeks are popular. Book flights and rooms early for those dates. More detail in [the best time to visit Kashmir](/best-time-to-visit-kashmir/).' } },
      ] },
      { id: 'stay', nav: 'Stay style', h: 'Choose your stay and *travel style*', blocks: [TIERS] },
      { id: 'quote', nav: 'Your quote', h: 'Know what *your quote covers*', blocks: [COVER] },
      { id: 'booking', nav: 'How to book', h: 'How booking *works*', blocks: [BOOKING] },
    ],
    faqTitle: 'Kashmir honeymoon: asked before booking',
    faq: [
      ['What is included in a Kashmir honeymoon package?', 'Only what is written in your quotation. Typically that is accommodation, the agreed meals, transfers and sightseeing by road. A houseboat night, private shikara, special dinner or room decoration is added on request and priced separately.'],
      ['How many days are best for a Kashmir honeymoon?', 'Five nights and six days give Srinagar, Gulmarg and Pahalgam at an easy pace. With seven nights you can add a night in Gulmarg and a second in Pahalgam.'],
      ['Which is the best month for a honeymoon in Kashmir?', 'It depends on what you want: December to February for snow, late March to April for tulips and blossom, May to June for green valleys, and September to October for autumn colour and fewer visitors.'],
      ['Can we stay in a houseboat?', 'Yes, as an option. Most couples take one night on a houseboat and the rest in hotels. We confirm the actual boat or category and its facilities before you decide.'],
      FAQ.price, FAQ.flights, FAQ.hotels, FAQ.payment,
    ],
    related: ['kashmir-classic-5-nights-6-days', 'kashmir-gulmarg', 'kashmir-pahalgam'],
    plan: { title: ['Plan your', 'Kashmir honeymoon'], topic: 'Kashmir Honeymoon (5 nights / 6 days)', type: 'Honeymoon' },
  }),

  tour({
    slug: 'family-holidays', name: 'Family holidays', film: 6,
    title: 'Kashmir Family Tour Packages: Kids & Seniors Welcome',
    desc: 'Kashmir family tour packages planned around children and senior citizens: fewer hotel changes, shorter days, the right rooms and one clear written quotation.',
    teaser: 'Fewer hotel changes and shorter days, for children and grandparents alike.',
    eyebrow: 'Kashmir tour packages for family',
    h1: 'Kashmir family tour packages, *with room for every generation*',
    lead: 'A good family holiday in Kashmir is decided less by the list of places than by **how many times you change hotels** and **how long the days are**. Tell us the ages of the children, how the rooms should be shared and how far the elders are comfortable walking, and we plan the route around those answers. The price is confirmed in one written quotation.',
    cta: 'Get my family quote',
    card: [['Duration', 'Your choice · 4 to 7 nights'], ['Pace', 'Shorter days'], ['Hotel changes', 'As few as possible'], ['Rooms', 'Planned for your family']],
    facts: [['Duration', '4 to 7 nights'], ['Base', 'Srinagar, with Pahalgam'], ['Pace', 'Shorter days, fewer moves'], ['Good for', 'Children, parents, grandparents'], ['Price', 'Quote on request']],
    sections: [
      { id: 'overview', nav: 'Overview', h: 'Plan for *the whole family*', blocks: [
        'Start with the practical questions, because they shape everything else: the ages of the children, who shares a room with whom, and any walking or accessibility needs. Then choose a comfortable base and compare long excursions with shorter local days. Your arrival time and the number of hotel changes matter as much as the list of destinations.',
        'The [Kashmir Classic](/kashmir-classic-5-nights-6-days/) is a balanced starting point for most families. An extra night often gives more value than trying to combine distant valleys in one day.',
        { quote: ["Thank you Ishfaq Bhai, make my family's dream come true.", 'Sarvjeet Singh Dhami'] },
      ] },
      { id: 'principles', nav: 'How we plan', h: 'Four things we plan *around a family*', blocks: [
        { cards: [
          ['Fewer hotel changes', 'Srinagar works as a base for Gulmarg and Sonamarg, so the family can unpack once for several nights.', 'Comfort'],
          ['Shorter days', 'One main outing a day, with time for meals and rest. Long drives are not stacked back to back.', 'Pace'],
          ['The right rooms', 'Family rooms, connecting rooms or extra beds are requested in advance and named in the quotation, subject to the property.', 'Rooms'],
          ['Walking comfort', 'Places with level paths, such as Betaab Valley and the Mughal gardens, are favoured when elders are travelling.', 'Access'],
        ] },
      ] },
      { id: 'route', nav: 'A sample route', h: 'A sample family route, *six nights*', blocks: [
        'This is one way to do it, with two nights in Pahalgam so there is a full day without a long drive. It can be shortened to four or five nights.',
        { days: [
          { title: 'Arrive in Srinagar', text: 'Airport transfer and an easy first evening. A short shikara ride if everyone has the energy.', tags: ['Night in Srinagar'] },
          { title: 'Srinagar at leisure', text: 'One or two gardens and the lake, with a long lunch break. No early start after the journey.', tags: ['Gardens', 'Night in Srinagar'] },
          { title: 'Gulmarg day trip', text: 'Snow or meadow, depending on the season. Gondola Phase 1 suits most ages; Phase 2 is higher and colder and is decided on the day.', tags: ['About 50 km each way', 'Night in Srinagar'] },
          { title: 'To Pahalgam', text: 'The scenic drive south with stops on the way. Afternoon by the river.', tags: ['About 90 km', 'Night in Pahalgam'] },
          { title: 'A full day in the valley', text: 'Aru and Betaab by local taxi at your own pace, or simply the riverside. No packing today.', tags: ['Local union taxi', 'Night in Pahalgam'] },
          { title: 'Back to Srinagar', text: 'Return by early afternoon, with time for shopping or a last evening on the lake.', tags: ['Night in Srinagar'] },
          { title: 'Departure', text: 'The morning is kept for your flight.', tags: ['Airport transfer'] },
        ] },
        { note: 'Sonamarg can replace the leisure day in Srinagar for families who are comfortable with a longer drive.' },
      ] },
      { id: 'kids-seniors', nav: 'Kids & seniors', h: 'Travelling with *children and seniors*', blocks: [
        { cols: [
          ['With children', ['Snow play at Gulmarg or Sonamarg is usually the highlight', 'Carry warm layers in every season; mountain weather changes quickly', 'Tell us about food preferences so meals can be arranged', 'Ask for child rates and bed arrangements to be shown separately']],
          ['With senior citizens', ['Srinagar (1,585 m) and Pahalgam (2,130 m) are gentle altitudes', 'Gondola Phase 2 reaches almost 4,000 m; it is optional', 'Ask for ground-floor rooms or lift access where it matters', 'Keep medicines in hand luggage and take a doctor’s advice before travel']],
        ] },
      ] },
      { id: 'season', nav: 'When to go', h: 'Best time to visit Kashmir *with family*', blocks: [
        'School holidays decide most family trips. **May and June** bring warm days and everything open, which also makes them the busiest and most expensive weeks. **December and January** are for families who want snow and are prepared for cold. **April, September and October** are the calmest months if your dates are flexible.',
        'See [the best time to visit Kashmir](/best-time-to-visit-kashmir/) for a month-by-month guide.',
      ] },
      { id: 'tours', nav: 'Routes to compare', h: 'Routes to *compare*', blocks: [{ tours: ['classic', 'group'] }] },
      { id: 'quote', nav: 'Your quote', h: 'Know what *your quote covers*', blocks: [COVER] },
    ],
    faqTitle: 'Family holidays: asked by parents',
    faq: [
      FAQ.pace,
      ['Which Kashmir tour package is best for a family?', 'For a first visit, a five or six night route based mainly in Srinagar with one or two nights in Pahalgam. It covers the main places with the fewest hotel changes.'],
      ['Is Kashmir suitable for small children?', 'Many families travel with young children. Keep the days short, carry warm clothing and plan rest time. For any health concern, ask your doctor before travelling to altitude.'],
      ['Can we get family rooms or connecting rooms?', 'We request them in advance and name the arrangement in your quotation. Availability depends on the property and your dates.'],
      FAQ.price, FAQ.hotels, FAQ.included, FAQ.payment,
    ],
    related: ['kashmir-classic-5-nights-6-days', 'kashmir-pahalgam', 'best-time-to-visit-kashmir'],
    plan: { title: ['Plan your', 'family holiday'], topic: 'a Kashmir family holiday', type: 'Family' },
  }),

  tour({
    slug: 'group-holidays', name: 'Group tours', film: 4,
    title: 'Kashmir Group Tour Packages for 10+ Travellers',
    desc: 'Kashmir group tour packages for 10 or more travellers: rooming lists, vehicles, meals and timing planned together. Past guests describe groups of 9, 16 and 62. Group quote on request.',
    teaser: 'Ten travellers or sixty: rooms, vehicles and meals planned together.',
    eyebrow: 'Kashmir group tour packages · 10+ travellers',
    h1: 'Kashmir group tour packages: *one group, one clear plan*',
    lead: 'Moving a group through Kashmir is mostly a matter of logistics: **rooms, vehicles, meals and timing**, agreed before anyone packs. We plan routes for friends, extended families, offices and community groups of **ten or more**. Travellers reviewing us on Google describe groups of **9, 16 and 62**. Send your group size, city and dates for a feasibility check and a written group quote.',
    cta: 'Get my group quote',
    card: [['Group size', '10 travellers or more'], ['Route', 'Planned around the group'], ['Quote', 'Per-person basis, in writing'], ['Coordinator', 'On request']],
    facts: [['Group size', '10 or more'], ['Largest in our reviews', '62 travellers'], ['Route', 'Built on the Kashmir Classic'], ['Good for', 'Friends, families, offices, communities'], ['Price', 'Group quote on request']],
    sections: [
      { id: 'overview', nav: 'Overview', h: 'One group, *many travel needs*', blocks: [
        'Share your group size, starting city, dates and preferred budget range. A group itinerary works best when room sharing, luggage, meals and daily travel time are considered together. Mention senior citizens, children and different arrival times before hotels and vehicles are proposed.',
        { note: 'Reviews describe past trips. They are not a guarantee that a particular vehicle, hotel block or service is available on your dates. That is what the feasibility check is for.' },
      ] },
      { id: 'agree', nav: 'What we agree', h: 'Three things agreed *before anyone packs*', blocks: [
        { cards: [
          ['Rooms & meals', 'A rooming list, adult and child sharing arrangements, the meal plan and any dietary requirements, all confirmed in writing.', '01'],
          ['Transport & timing', 'Vehicle type, seat and luggage capacity, pickup points and how different arrivals will be coordinated.', '02'],
          ['A clear group quote', 'The total, the per-person basis, the minimum group size it assumes, individual extras and whether a coordinator is included.', '03'],
        ] },
      ] },
      { id: 'route', nav: 'A sample route', h: 'A sample *five-night group route*', blocks: [
        'Most groups follow the shape of the [Kashmir Classic](/kashmir-classic-5-nights-6-days/). The number of hotel changes and the start times are adapted to the group, because not every guest wants the same pace.',
        { days: [
          { title: 'Arrivals in Srinagar', text: 'Arrivals at different times are coordinated before hotels and vehicles are proposed. Evening at Dal Lake.', tags: ['Night in Srinagar'] },
          { title: 'Gulmarg, its own outing', text: 'A separate day for Gulmarg, so nobody is rushed. Gondola tickets and snow activities are quoted per person and are best booked well in advance for a group.', tags: ['About 50 km each way'] },
          { title: 'Sonamarg, its own outing', text: 'Another dedicated day, with the start time agreed with the group rather than assumed.', tags: ['About 80 km each way'] },
          { title: 'To Pahalgam', text: 'Move to the valley with stops on the way. The vehicle plan is agreed for the size of the group.', tags: ['About 90 km', 'Night in Pahalgam'] },
          { title: 'Side valleys and return', text: 'Aru and Betaab by local union taxis, which are charged per vehicle. Return to Srinagar.', tags: ['Local union taxi', 'Night in Srinagar'] },
          { title: 'Departures', text: 'Airport transfers are staggered around the group’s flights.', tags: ['Airport transfers'] },
        ] },
        { film: 20, cap: 'Gulmarg in winter', wide: true },
      ] },
      { id: 'organiser', nav: 'For organisers', h: 'A checklist for *the organiser*', blocks: [
        { ol: [
          'Collect names, ages and room-sharing preferences in one list.',
          'Note every arrival and departure flight; one late flight changes the first day for everyone.',
          'Decide the meal plan and collect dietary needs, including vegetarian and Jain requirements.',
          'Agree what is paid by the group and what each traveller pays individually, such as gondola tickets and ponies.',
          'Name one person in the group as our point of contact during the trip.',
          'Ask for separate quotes if the group size is uncertain, each stating the number it assumes.',
        ] },
      ] },
      { id: 'quote', nav: 'Your quote', h: 'Know what *your group quote covers*', blocks: [COVER] },
      { id: 'voices', nav: 'Reviews', h: 'Group travellers, *in their own words*', blocks: [
        'All 157 Google reviews are on [our reviews page](/reviews/), shown exactly as written.',
        { quote: ['TravelQue is one of the best in Kashmir.', 'Kunal Sonawane, who travelled in a group of 16'] },
      ] },
    ],
    faqTitle: 'Group tours: asked by organisers',
    faq: [
      ['Can you quote for 60 or more travellers?', 'Send your group size and dates for a feasibility check. Room blocks, transport, meal arrangements and coordination are confirmed in the actual proposal. A past group review does not confirm availability for your dates.'],
      ['Do you publish group price slabs?', 'No. Ask for separate quotes showing the group size, rooms and services each price assumes.'],
      ['What is the minimum size for a group tour?', 'We treat ten or more travellers as a group. Smaller parties are quoted as a private tour on the same routes.'],
      ['Can group members arrive on different flights?', 'Yes. Share every arrival time early, so transfers and the first day’s plan can be coordinated before hotels and vehicles are proposed.'],
      FAQ.included, FAQ.pace, FAQ.payment,
    ],
    related: ['kashmir-classic-5-nights-6-days', 'reviews', 'family-holidays'],
    plan: { title: ['Plan your', 'group holiday'], topic: 'a Kashmir group tour', type: 'Group' },
  }),
];

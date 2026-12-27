// All sub-page content. Facts come from travelqueholidays.com (snapshot Nov 2026).
// Do not invent prices, hotels, guarantees or team details. See ROADMAP.md for the scene kit.
// Films (0-based, see FILMS in src/main.js): 0 winter valley · 1 Lidder, Pahalgam · 2 winter road trip
// 3 Dal Lake · 4 group in snow · 5 Gulmarg pines · 6 Sonamarg pony trail · 7 pine stream · 8 Aharbal
// 9 Gulmarg gondola · 10 frozen falls · 11 highlands road · 12 snow switchbacks · 13 chinar & saffron
// 14 Lidder aerial · 15 Thajiwas glacier

export const TOURS = {
  classic: {
    href: '/kashmir-classic-5-nights-6-days/', tag: 'Classic Kashmir', dur: '5N / 6D', title: ['Kashmir', 'Classic'],
    route: 'Srinagar · Gulmarg · Sonamarg · Pahalgam', topic: 'Kashmir Classic',
    desc: 'A balanced first Kashmir holiday with lakeside time, mountain day trips and a night in the Pahalgam valley.',
  },
  honeymoon: {
    href: '/kashmir-honeymoon/', tag: 'Time together', dur: '5N / 6D', title: ['Kashmir', 'Honeymoon'],
    route: 'Srinagar · houseboat option · Gulmarg · Pahalgam', topic: 'Kashmir Honeymoon',
    desc: 'A couple-focused Kashmir itinerary with room for lake time, valley scenery and a slower rhythm. Personal touches are quoted individually.',
  },
  family: {
    href: '/family-holidays/', tag: 'Every generation', dur: 'Your pace', title: ['Family', 'holidays'],
    route: 'Fewer hotel changes · shorter days', topic: 'a family holiday',
    desc: 'A route that gives every generation room to enjoy the journey, shaped around children, seniors and walking comfort.',
  },
  group: {
    href: '/group-holidays/', tag: '10+ travellers', dur: 'Groups', title: ['Group', 'tours'],
    route: 'Rooms · vehicles · meals, planned together', topic: 'a group tour',
    desc: 'Bring your family, friends or community together with a route planned around your group.',
  },
};

const FAQ = {
  hotels: ['Which hotels and houseboats do you use?', 'Your quotation identifies the proposed property or category, room type, nights and meal plan. Ask about houseboat facilities and any upgrade cost before confirming. Names are selected around dates and availability, not guaranteed by a sample itinerary.'],
  included: ['Are meals, transfers and activities included?', 'Only services listed in your written quotation are included. Ask for airport transfers, meals, local taxis, entry tickets, shikara rides and gondola tickets to be itemised. Optional activities and personal expenses may be extra.'],
  pace: ['Can families and senior citizens travel at a slower pace?', 'Yes. Share walking comfort, room access needs and preferred breaks before the route is prepared. We can discuss shorter outings and fewer hotel changes. Suitability for any medical condition needs separate professional advice.'],
  payment: ['What is the payment and cancellation process?', 'Request the actual advance, accepted payment method, balance deadline, supplier cancellation charges and refund process in writing before paying. We do not publish a deposit percentage or a refund timeline that has not been confirmed for your booking.'],
};

const TIERS = {
  type: 'grid', name: 'Stay & travel style', label: '( Choose your stay )', h: ['Three ways', 'to stay'], film: 10,
  items: [
    ['Standard', 'A comfortable base and a route that works within your budget. Ask about room facilities, location, meals and the cost of any houseboat night.'],
    ['Deluxe', 'Compare the proposed hotel category, room type and transport with the Standard quote. A category label alone does not identify the property.'],
    ['Premium', 'Preferred locations, upgraded rooms and individual experiences. Exact property names and every special inclusion appear in the final quotation.'],
  ],
};

const COVER = {
  type: 'cover', name: 'What your quote covers', label: '( Read before you pay )', h: ['Know what', 'your quote covers'], film: 17,
  a: ['Confirm as inclusions', ['Accommodation nights, property or category, room sharing', 'Meal plan and any specified special meals', 'Arrival and departure transfers, vehicle type, sightseeing route', 'Shikara ride or other activity, only if specifically listed', 'Driver allowance, parking, tolls and applicable taxes', 'Trip contact and support arrangements']],
  b: ['Check separately', ['Flights and train tickets', 'Gondola, pony, sledge and other optional activities', 'Local taxi charges or transport outside the agreed route', 'Entry tickets and meals not listed', 'Insurance, personal expenses, laundry and tips']],
  note: 'These are quotation checks, not a promise that every listed service is included. Rates depend on dates, occupancy, property availability, transport and selected activities. Child and group rates are quoted separately.',
};

const dest = (o) => ({ kind: 'Destination', dest: 'Kashmir', ...o });

export const pages = [
  dest({
    slug: 'kashmir-srinagar', name: 'Srinagar', film: 3,
    title: 'Srinagar & Dal Lake Holidays — Travel Que Holidays',
    desc: 'Plan lakeside days in Srinagar with a Kashmir-based team: Dal Lake, gardens, hotel or houseboat stays. Personalised itinerary and a clear written quotation.',
    rows: [['Srinagar,'], ['lakeside days &'], ['a gentle start', 1]],
    lead: 'Let Srinagar be more than a stop between mountain outings. Make time for the lake, the gardens and the slower moments that give a Kashmir holiday its character.',
    cta: 'Plan my Srinagar trip',
    stats: [['Dal Lake', 'Shikara & houseboat options'], ['Day 1', 'Where the Classic route begins'], ['Quote', 'On request, for your dates']],
    scenes: [
      { type: 'story', label: '( Your Srinagar holiday )', keys: 'srinagar,lakeside,chapter', sig: ['Best as', 'The first and last chapter of a wider route'],
        text: 'Srinagar brings together city visits and a lakeside atmosphere. It is a chapter within a wider Kashmir route, and the right amount of time depends on your arrival, where you want to stay and the places you want to see next.' },
      { type: 'chapters', name: 'Three ways in', label: '( What to make time for )', items: [
        { film: 3, title: 'Dal Lake', em: 'the lake setting', desc: 'Time beside the water, or out on it. A boat experience is discussed with the activity and its cost clearly specified, so it is a line in your quote and never a surprise.', tags: ['Shikara ride', 'Lakeside time', 'Clear costs'] },
        { film: 18, title: 'Gardens', em: '& city visits', desc: 'Choose sightseeing by interest instead of trying to visit every stop in a single day. A few places seen properly stay with you longer.', tags: ['Garden visits', 'By interest', 'No rushed lists'] },
        { film: 7, title: 'Your stay', em: 'hotel or houseboat', desc: 'Compare a hotel stay with a houseboat enquiry. The property, its facilities and the exact arrangements are confirmed before you decide.', tags: ['Hotel', 'Houseboat enquiry', 'Confirmed in writing'] },
      ] },
      { type: 'steps', name: 'Srinagar in the route', label: '( On the Kashmir Classic )', h: ['Where Srinagar', 'sits in six days'], film: 21, items: [
        ['Arrive and settle', 'Your airport transfer is planned around your arrival time. Settle into your hotel or houseboat, then a relaxed first look at Dal Lake.'],
        ['A base for mountain days', 'Gulmarg and Sonamarg are full-day excursions that return to Srinagar, so you unpack once for the first three nights.'],
        ['The last night', 'Come back from Pahalgam for a final night, and keep the last morning around your flight. No distant excursion before departure.'],
      ] },
      { type: 'tours', cards: ['classic', 'honeymoon'], film: 11, h: ['Routes that', 'begin here'], p: 'Both start with Srinagar. Your stays, vehicle and final price are confirmed in one written quotation.' },
    ],
    plan: { title: ['Ready to', 'see Srinagar?'], topic: 'Srinagar' },
    next: 'kashmir-gulmarg', nextSub: 'Where the mountain is the main event',
  }),

  dest({
    slug: 'kashmir-gulmarg', name: 'Gulmarg', film: 9,
    title: 'Gulmarg Holidays, Planned Around You — Travel Que Holidays',
    desc: 'Gulmarg day visits and overnight stays planned by a Kashmir-based team. Honest answers on the gondola, snow and seasons, with a clear written quotation.',
    rows: [['Gulmarg,'], ['where the mountain'], ['is the main event', 1]],
    lead: 'Give Gulmarg its own place in your Kashmir holiday. Plan the day around one or two priorities, with time left to enjoy the surroundings.',
    cta: 'Discuss my Gulmarg visit',
    stats: [['Day 2', 'On the Kashmir Classic'], ['Gondola', 'Optional, quoted separately'], ['Quote', 'On request, for your dates']],
    scenes: [
      { type: 'story', label: '( Why visit Gulmarg )', keys: 'gulmarg,mountain,scenery,pace', sig: ['Best for', 'Couples · families · a contrast to Srinagar'],
        text: 'Gulmarg is for travellers who want mountain scenery to be the main event. Start by deciding what you want from the visit: scenery, time outdoors, an optional gondola ride or a quieter overnight chapter. That choice shapes the pace.' },
      { type: 'chapters', name: 'A closer look', label: '( What makes it worth the day )', items: [
        { film: 5, title: 'Mountain', em: 'surroundings', desc: 'Allow time to enjoy the setting beyond a single ticketed attraction. The meadow and the pines are the reason you came.', tags: ['Meadows', 'Pine forest', 'Time outdoors'] },
        { film: 20, title: 'Optional', em: 'experiences', desc: 'The gondola and other activities are discussed separately, including the exact booking and what is not included.', tags: ['Gondola', 'Subject to availability', 'Itemised'] },
        { film: 22, title: 'Season', em: 'aware planning', desc: 'Choose a realistic day for your dates instead of assuming every season offers the same experience. Snow and clear views are never guaranteed.', tags: ['Winter snow', 'Summer meadows', 'Weather-dependent'] },
      ] },
      { type: 'steps', name: 'Fitting it in', label: '( Plan a comfortable day )', h: ['How Gulmarg fits', 'your journey'], film: 12, items: [
        ['Day visit or overnight', 'Decide whether Gulmarg is a dedicated day from Srinagar or an overnight base within a wider route. They are different choices, not interchangeable products.'],
        ['One main activity', 'Allow time for the journey and choose one main activity, with room for breaks around it.'],
        ['A plan for the weather', 'Agree an alternative for poor visibility, access changes or activities that cannot operate as expected.'],
      ] },
      { type: 'faq', label: '( Before you decide )', h: ['Gulmarg,', 'honestly answered'], film: 23, items: [
        ['Is the gondola automatically included?', 'No. Ask for the ticket category and arrangements in the written quotation. A destination tour does not automatically include every attraction or activity.'],
        ['Day visit or overnight stay?', 'A day visit can work within a Srinagar-based route, while an overnight plan may offer a slower rhythm. Your total nights, interests and transport plan should guide the choice.'],
        ['Will I see snow?', 'Snow conditions are seasonal and weather-dependent. Tell us what matters most, but do not treat snow or clear views as guaranteed inclusions.'],
        ['What should I confirm about transport?', 'Clarify vehicle arrangements, local travel requirements, attraction admission and meeting points, especially if different providers are involved in parts of the day.'],
      ] },
    ],
    plan: { title: ['Ready to', 'see Gulmarg?'], topic: 'Gulmarg' },
    next: 'kashmir-pahalgam', nextSub: 'A valley stay with time to slow down',
  }),

  dest({
    slug: 'kashmir-pahalgam', name: 'Pahalgam', film: 14,
    title: 'Pahalgam Holidays — A Valley Stay with Time to Slow Down | Travel Que',
    desc: 'Plan a Pahalgam valley stay with a Kashmir-based team: the Lidder river, Betaab, Aru and Chandanwari at a comfortable pace. Clear written quotation.',
    rows: [['Pahalgam,'], ['a valley stay with'], ['time to slow down', 1]],
    lead: 'Make Pahalgam the quieter chapter of your Kashmir journey. Give the surroundings room to unfold, on a scenic outing, a leisurely stay or a mix of both.',
    cta: 'Plan my Pahalgam trip',
    stats: [['Lidder', 'The river beside you'], ['Night 4', 'On the Kashmir Classic'], ['Quote', 'On request, for your dates']],
    scenes: [
      { type: 'story', label: '( Your Pahalgam holiday )', keys: 'pahalgam,valley,pace,overnight', sig: ['Best as', 'The slow chapter after the city'],
        text: 'Pahalgam offers a valley setting that changes the pace of a city-based itinerary. An overnight stay and a quick visit create different experiences, so choose according to the time you want to spend simply being there.' },
      { type: 'chapters', name: 'Three ways in', label: '( What to make time for )', items: [
        { film: 1, title: 'Valley', em: 'atmosphere', desc: 'Make the landscape and unhurried time part of the plan, not just the drive to the destination. Pine forests and the Lidder do the rest.', tags: ['Lidder river', 'Pine forests', 'Unhurried time'] },
        { film: 7, title: 'Selective', em: 'excursions', desc: 'Betaab Valley, Aru and Chandanwari are discussed according to road conditions and your priorities, with the local transport needed for each.', tags: ['Betaab Valley', 'Aru Valley', 'Chandanwari'] },
        { film: 16, title: 'A comfortable', em: 'pace', desc: 'Sightseeing is matched to your group’s walking comfort, children’s needs and preferred downtime.', tags: ['Walking comfort', 'Children', 'Downtime'] },
      ] },
      { type: 'steps', name: 'Pahalgam in the route', label: '( On the Kashmir Classic )', h: ['Two days', 'in the valley'], film: 13, items: [
        ['The road from Srinagar', 'Move to Pahalgam with breaks along the route where practical. Seasonal saffron-field views or a heritage stop can be discussed.'],
        ['An afternoon by the river', 'Check in and leave time to enjoy the Lidder valley without a rushed sightseeing list.'],
        ['The side valleys', 'Next morning, the outings you chose. Local taxi arrangements and charges are specified, then you return to Srinagar for the final night.'],
      ] },
      { type: 'tours', cards: ['classic', 'honeymoon'], film: 18, h: ['Routes with', 'a Pahalgam night'], p: 'Both itineraries stay in the valley. Your stays, vehicle and final price are confirmed in one written quotation.' },
    ],
    plan: { title: ['Ready to', 'see Pahalgam?'], topic: 'Pahalgam' },
    next: 'kashmir-sonamarg', nextSub: 'A purposeful day in the meadow of gold',
  }),

  dest({
    slug: 'kashmir-sonamarg', name: 'Sonamarg', film: 15,
    title: 'Sonamarg Holidays, Planned Around You — Travel Que Holidays',
    desc: 'A realistic Sonamarg day planned by a Kashmir-based team: mountain scenery, the Thajiwas area and honest answers on access, weather and inclusions.',
    rows: [['Sonamarg,'], ['a purposeful day in'], ['the meadow of gold', 1]],
    lead: 'A striking landscape deserves time to enjoy it, on a route that takes account of the journey and the conditions on the day.',
    cta: 'Discuss my Sonamarg visit',
    stats: [['Day 3', 'On the Kashmir Classic'], ['Thajiwas', 'Subject to access'], ['Quote', 'On request, for your dates']],
    scenes: [
      { type: 'story', label: '( Why visit Sonamarg )', keys: 'sonamarg,landscape,outdoors,time', sig: ['Best for', 'Scenery-minded couples · families · groups'],
        text: 'Choose Sonamarg when landscape and time outdoors are important parts of your holiday. A balanced outing leaves room for the approach, a relaxed visit and the return, rather than treating travel time as if it were time at the destination.' },
      { type: 'chapters', name: 'A closer look', label: '( What makes it worth the day )', items: [
        { film: 6, title: 'Landscape', em: 'led travel', desc: 'Let the surroundings be the main experience instead of making every stop dependent on an activity.', tags: ['Sindh valley', 'Snow peaks', 'Pony trails'] },
        { film: 22, title: 'A flexible', em: 'day', desc: 'Optional plans are agreed according to conditions, access and your group’s preferences. A visit towards the Thajiwas area depends on access and local arrangements.', tags: ['Thajiwas area', 'Condition-dependent', 'Optional'] },
        { film: 11, title: 'A wider', em: 'Kashmir route', desc: 'Compare a dedicated outing with your other priorities, to avoid unnecessary backtracking.', tags: ['From Srinagar', 'Full day', 'Realistic return'] },
      ] },
      { type: 'steps', name: 'Fitting it in', label: '( Plan a comfortable day )', h: ['How Sonamarg fits', 'your journey'], film: 12, items: [
        ['Check the route', 'Confirm the proposed route is practical for your dates and for the place you will be staying.'],
        ['Choose the balance', 'Travel, time outdoors and breaks, in the proportion that suits your group.'],
        ['Keep options open', 'Optional activities stay flexible, with agreed alternatives if conditions affect the day.'],
      ] },
      { type: 'faq', label: '( Before you decide )', h: ['Sonamarg,', 'honestly answered'], film: 10, items: [
        ['Sonamarg or Sonmarg?', 'Both spellings are commonly used for the same place. Your itinerary should still identify the actual route and the places included in the outing.'],
        ['Will a glacier excursion be included?', 'Not unless that specific experience and its arrangements are listed in the quotation. A general Sonamarg tour does not automatically include local activities or transport.'],
        ['Can Sonamarg fit into a short Kashmir break?', 'It depends on your available days, other priorities and current conditions. Tell us what you most want to experience so the route can be kept realistic.'],
        ['What if the road or weather changes?', 'Road access, weather and activity arrangements may change. Confirm the planned journey and the services included, and ask how delays or a revised route would be handled under your booking conditions.'],
      ] },
    ],
    plan: { title: ['Ready to', 'see Sonamarg?'], topic: 'Sonamarg' },
    next: 'kashmir-classic-5-nights-6-days', nextSub: 'All four valleys in six days',
  }),

  {
    slug: 'kashmir-classic-5-nights-6-days', name: 'Kashmir Classic', kind: 'Tour', film: 11, type: 'Family',
    title: 'Kashmir Classic — 5 Nights / 6 Days Itinerary | Travel Que Holidays',
    desc: 'Srinagar, Gulmarg, Sonamarg and Pahalgam in six days. Day-by-day Kashmir Classic itinerary, stay options and what to check in your quote. Price on request.',
    rows: [['Kashmir Classic,'], ['six days through'], ['four valleys', 1]],
    lead: 'A balanced first Kashmir holiday with lakeside time, mountain day trips and a night in the Pahalgam valley.',
    cta: 'Get this package quote',
    stats: [['5N / 6D', 'Five nights, six days'], ['4', 'Valleys'], ['Quote', 'On request, per person']],
    scenes: [
      { type: 'story', label: '( A journey that fits your time )', keys: 'starting,written,quotation,pace', sig: ['Suggested itinerary', 'Adjusted around your dates'],
        text: 'This route is a starting point. Your final route, overnight stops and selected experiences are confirmed in a written quotation for your dates. Tell us your arrival city, flight times and preferred pace, so the proposal reflects the time you actually have.' },
      { type: 'chapters', name: 'Day by day', label: '( Your day-by-day itinerary )', days: true, items: [
        { film: 3, title: 'Arrival', em: 'in Srinagar', desc: 'Your airport transfer is planned around your arrival time. Settle into your hotel or chosen houseboat before a relaxed introduction to Dal Lake.', tags: ['Airport transfer', 'Hotel or houseboat', 'Dal Lake'], link: ['About Srinagar', '/kashmir-srinagar/'] },
        { film: 21, title: 'Gulmarg', em: 'day excursion', desc: 'A full day for the journey to Gulmarg, its meadows and mountain setting. Gondola tickets and local activities are optional and arranged separately unless explicitly included.', tags: ['Meadows', 'Gondola optional', 'Return to Srinagar'], link: ['About Gulmarg', '/kashmir-gulmarg/'] },
        { film: 15, title: 'Sonamarg', em: '& the Sindh valley', desc: 'Mountain scenery and time outdoors. A visit towards the Thajiwas area depends on access and local arrangements. The return to Srinagar is kept realistic.', tags: ['Sindh valley', 'Thajiwas area', 'Return to Srinagar'], link: ['About Sonamarg', '/kashmir-sonamarg/'] },
        { film: 13, title: 'Srinagar', em: 'to Pahalgam', desc: 'Move to Pahalgam with breaks along the route. Seasonal saffron-field views or a heritage stop can be discussed. Check in and enjoy the Lidder valley.', tags: ['Saffron fields, in season', 'Lidder valley', 'Night in Pahalgam'], link: ['About Pahalgam', '/kashmir-pahalgam/'] },
        { film: 14, title: 'Pahalgam', em: 'valleys & Srinagar', desc: 'Betaab Valley, Aru and Chandanwari according to road conditions and your priorities. Local taxi charges are specified. Return to Srinagar for the final night.', tags: ['Betaab Valley', 'Aru', 'Chandanwari'] },
        { film: 18, title: 'Departure', em: 'from Srinagar', desc: 'The final morning is kept around your flight. Airport reporting time, hotel departure and transfer are confirmed in advance.', tags: ['Airport transfer', 'No rushed excursion'] },
      ] },
      TIERS,
      COVER,
      { type: 'faq', label: '( Questions before you book )', h: ['Asked', 'before booking'], film: 12, items: [FAQ.hotels, FAQ.included, FAQ.pace, FAQ.payment] },
    ],
    plan: { title: ['Plan your', 'Kashmir Classic'], topic: 'Kashmir Classic' },
    next: 'kashmir-honeymoon', nextSub: 'The same valleys, at a slower rhythm for two',
  },

  {
    slug: 'kashmir-honeymoon', name: 'Honeymoon', kind: 'Tour', film: 0, type: 'Honeymoon',
    title: 'Kashmir Honeymoon — 5 Nights / 6 Days | Travel Que Holidays',
    desc: 'A couple-focused Kashmir itinerary: Srinagar with a houseboat option, Gulmarg and Pahalgam at a slower rhythm. Personal touches quoted individually.',
    rows: [['Kashmir,'], ['at a slower rhythm,'], ['for two', 1]],
    lead: 'A couple-focused itinerary with room for lake time, valley scenery and unhurried days. Personal touches are quoted individually.',
    cta: 'Get this package quote',
    stats: [['5N / 6D', 'Five nights, six days'], ['Houseboat', 'Optional night on the lake'], ['Quote', 'On request, per person']],
    scenes: [
      { type: 'story', label: '( A journey for two )', keys: 'two,quiet,written,quote', sig: ['Suggested itinerary', 'Adjusted around your dates'],
        text: 'Fewer stops, longer evenings. This route leaves room for a private shikara ride, a quiet morning or a houseboat night, and each of those is confirmed individually in your written quote, so nothing about the trip is assumed.' },
      { type: 'chapters', name: 'Day by day', label: '( Your day-by-day itinerary )', days: true, items: [
        { film: 3, title: 'A gentle', em: 'Srinagar welcome', desc: 'Start with a private transfer if selected in your quote. Choose a hotel or a houseboat night and leave your first evening open for lakeside time.', tags: ['Private transfer option', 'Hotel or houseboat', 'Open evening'] },
        { film: 18, title: 'Dal Lake', em: '& Srinagar', desc: 'A private shikara ride, garden visits and time in the city. Houseboat category, ride duration and any special meal are confirmed individually.', tags: ['Private shikara', 'Gardens', 'City time'] },
        { film: 19, title: 'Gulmarg', em: 'scenery', desc: 'A dedicated mountain day without a long list of extra stops. Gondola tickets depend on availability and are not automatically included.', tags: ['Mountain day', 'Gondola optional'] },
        { film: 1, title: 'Pahalgam', em: 'valley stay', desc: 'A change of setting. Choose a comfortable property and allow an unhurried afternoon. Room upgrades and special decorations are optional requests.', tags: ['Lidder valley', 'Unhurried afternoon', 'Upgrades on request'] },
        { film: 14, title: 'Your valley', em: 'outing', desc: 'An accessible local valley visit, or a quieter morning together, before returning to Srinagar. Local taxi costs are listed clearly.', tags: ['Valley visit', 'Or a slow morning'] },
        { film: 11, title: 'Homeward', em: 'journey', desc: 'The morning stays centred on your flight and transfer. A honeymoon label does not automatically include dinner, decorations or a houseboat: check each in the written quote.', tags: ['Airport transfer', 'Everything itemised'] },
      ] },
      TIERS,
      COVER,
      { type: 'faq', label: '( Questions before you book )', h: ['Asked', 'before booking'], film: 12, items: [FAQ.hotels, FAQ.included, FAQ.payment] },
    ],
    plan: { title: ['Plan your', 'Kashmir honeymoon'], topic: 'Kashmir Honeymoon' },
    next: 'family-holidays', nextSub: 'A route with room for every generation',
  },

  {
    slug: 'family-holidays', name: 'Family holidays', kind: 'Tour', film: 6, type: 'Family',
    title: 'Kashmir Family Holidays — Travel Que Holidays',
    desc: 'Kashmir family holidays planned around children, seniors and walking comfort: fewer hotel changes, shorter days and one clear written quotation.',
    rows: [['Kashmir,'], ['with room for'], ['every generation', 1]],
    lead: 'A route that gives grandparents, parents and children room to enjoy the journey, each at their own pace.',
    cta: 'Get my family quote',
    stats: [['3', 'Generations, one route'], ['Fewer', 'Hotel changes'], ['Quote', 'On request, for your family']],
    scenes: [
      { type: 'story', label: '( Plan for the whole family )', keys: 'children,comfortable,arrival,destinations', sig: ['Start with', 'The people, then the places'],
        text: 'Start with the ages of children, room sharing preferences and any walking or accessibility needs. Choose a comfortable base, and compare long excursions with shorter local days. Your arrival time and the number of hotel changes matter as much as the list of destinations.' },
      { type: 'grid', name: 'What makes it work', label: '( A family pace )', h: ['Slower is', 'the better trip'], film: 19, items: [
        ['A comfortable base', 'Fewer hotel changes mean less packing and more time together. We discuss which nights are worth moving for.'],
        ['Shorter days', 'Long excursions are compared with shorter local days, with breaks planned for children and seniors.'],
        ['An extra night', 'One more night often offers more value than trying to combine several distant valleys in a single day.'],
      ] },
      { type: 'steps', name: 'What to tell us', label: '( Four things to share )', h: ['Tell us about', 'your family'], film: 7, items: [
        ['Who is travelling', 'Adults, children and their ages, and how you would like to share rooms.'],
        ['Walking & access', 'Walking comfort, room access needs and preferred breaks, before the route is prepared.'],
        ['Food & vehicle', 'Dietary requests, and a vehicle with seats and luggage space for the entire party.'],
        ['Arrival & departure', 'Flight or train times, so the first and last days are planned around them.'],
      ] },
      { type: 'tours', cards: ['classic', 'group'], film: 13, h: ['A balanced', 'starting point'], p: 'The Kashmir Classic adapts well to families. Travelling as ten or more? Ask for a group quote.' },
      { type: 'faq', label: '( Family travel questions )', h: ['Asked', 'by families'], film: 10, items: [FAQ.pace, FAQ.hotels, FAQ.included, FAQ.payment] },
    ],
    plan: { title: ['Plan your', 'family holiday'], topic: 'a family holiday' },
    next: 'group-holidays', nextSub: 'Ten travellers or sixty, one clear plan',
  },

  {
    slug: 'group-holidays', name: 'Group tours', kind: 'Tour', film: 4, type: 'Group',
    title: 'Kashmir Group Tours for 10+ Travellers — Travel Que Holidays',
    desc: 'Kashmir group tours for 10 or more: rooming, vehicles, meals and timing planned together. Past guests describe groups of 9, 16 and 62. Group quote on request.',
    rows: [['One group,'], ['many travel needs,'], ['one clear plan', 1]],
    lead: 'Bring your family, friends or community together with a route planned around your group.',
    cta: 'Get my group quote',
    stats: [['10+', 'Travellers'], ['62', 'Largest group in our reviews'], ['Quote', 'On request, per group']],
    scenes: [
      { type: 'story', label: '( One group, many needs )', keys: 'group,together,arrival', sig: ['Tell us', 'Size · city · dates · budget range'],
        text: 'Share your group size, starting city, dates and preferred budget range. A group itinerary works best when room sharing, luggage, meals and daily travel time are considered together. Mention senior citizens, children and different arrival times before hotels and vehicles are proposed.' },
      { type: 'grid', name: 'What we plan together', label: '( Three things to agree )', h: ['Agreed before', 'anyone packs'], film: 21, items: [
        ['Rooms & meals', 'A rooming list, adult and child sharing arrangements, the meal plan and any dietary requirements, all confirmed.'],
        ['Transport & timing', 'Vehicle type, seat and luggage capacity, pickup points and how different arrivals will be coordinated.'],
        ['A clear group quote', 'The total, the per-person basis, minimum group size, individual extras and whether a coordinator is included.'],
      ] },
      { type: 'chapters', name: 'A sample route', label: '( A sample five-night route )', items: [
        { film: 3, title: 'Srinagar', em: 'start & finish', desc: 'Begin in Srinagar and return for departure. Arrivals at different times are coordinated before hotels and vehicles are proposed.', tags: ['Arrival', 'Dal Lake', 'Departure'], link: ['About Srinagar', '/kashmir-srinagar/'] },
        { film: 20, title: 'Gulmarg', em: 'its own outing', desc: 'A separate day for Gulmarg, so nobody is rushed. Optional activities are quoted per person.', tags: ['Day excursion', 'Gondola optional'], link: ['About Gulmarg', '/kashmir-gulmarg/'] },
        { film: 6, title: 'Sonamarg', em: 'its own outing', desc: 'Another dedicated day, with early starts adapted to your group rather than assumed.', tags: ['Day excursion', 'Flexible start'], link: ['About Sonamarg', '/kashmir-sonamarg/'] },
        { film: 1, title: 'Pahalgam', em: 'valley time', desc: 'Add time in the valley. The number of hotel changes is adapted to the group, because not every guest wants the same pace.', tags: ['Lidder valley', 'Fewer hotel changes'], link: ['About Pahalgam', '/kashmir-pahalgam/'] },
      ] },
      { type: 'voices' },
      { type: 'faq', label: '( Questions for your organiser )', h: ['Asked', 'by organisers'], film: 10, items: [
        ['Can you quote for 60 or more travellers?', 'Send your group size and dates for a feasibility check. Room blocks, transport, meal arrangements and coordination are confirmed in the actual proposal. A past group review does not confirm availability for your dates.'],
        ['Do you publish group price slabs?', 'No. Ask for separate quotes showing the group size, rooms and services each price assumes.'],
        FAQ.included, FAQ.pace, FAQ.payment,
      ] },
    ],
    plan: { title: ['Plan your', 'group holiday'], topic: 'a group tour' },
    next: 'reviews', nextSub: '157 travellers, in their own words',
  },

  {
    slug: 'reviews', name: 'Reviews', kind: 'Travel Que', film: 7,
    title: 'Google Reviews — 5.0★ from 157 Travellers | Travel Que Holidays',
    desc: 'All 157 Google reviews of Travel Que Holidays, as written by travellers. 5.0★ average. Search by name or keyword and read them on Google.',
    rows: [['157 reviews.'], ['Real journeys,'], ['in their own words', 1]],
    lead: 'Genuine traveller feedback from our Google Business Profile, shown as it was written.',
    cta: 'Plan your own trip',
    stats: [['5.0★', 'Average on Google'], ['157', 'Reviews'], ['24 Nov 2026', 'Snapshot date']],
    scenes: [
      { type: 'story', label: '( How to read this page )', keys: 'written,typos,google', sig: ['Source', 'Google Business Profile'],
        text: 'Every review here was written by a traveller on Google. We show short excerpts exactly as they were written, typos included, in a snapshot taken on 24 November 2026. Open any card to read the full review on Google.' },
      { type: 'wall', film: 10 },
    ],
    plan: { title: ['Ready to', 'write your own?'], topic: 'a Kashmir trip' },
    next: 'gallery', nextSub: 'Now see the valley through our lens',
  },

  {
    slug: 'gallery', name: 'Gallery', kind: 'Travel Que', film: 14,
    title: 'Kashmir Photo & Video Gallery — Travel Que Holidays',
    desc: 'Films from Srinagar, Gulmarg, Pahalgam, Sonamarg and the roads between: snow, lakes, waterfalls, gardens and mountain drives in every season.',
    rows: [['Kashmir,'], ['shot on'], ['location', 1]],
    lead: 'Snowy valleys, lake mornings, mountain roads — every frame from our own trips through the valley.',
    cta: 'Plan a trip here',
    stats: [['22', 'Films from the valley'], ['4', 'Valleys'], ['2', 'Seasons: snow & green']],
    scenes: [
      { type: 'story', label: '( The gallery )', keys: 'kashmir,valley,season', sig: ['— Travel Que Holidays', 'Filmed on location'],
        text: 'Every film on this page was made on real Kashmir roads: winter snow, Dal Lake mornings, waterfalls in spate, the Lidder valley and the high passes. It is the same valley your holiday will show you, in the season you choose.' },
      { type: 'reel' },
      { type: 'sheet', label: '( The contact sheet )', h: ['Twenty-two films.', 'One Kashmir.'], film: 11 },
    ],
    plan: { title: ['See it', 'in person?'], topic: 'a Kashmir trip' },
    next: 'about-us', nextSub: 'The people behind the camera',
  },

  {
    slug: 'about-us', name: 'Our story', kind: 'Travel Que', film: 13,
    title: 'About Travel Que Holidays — A Kashmir Travel Company in Pattan',
    desc: 'Travel Que Holidays is based in Pattan, Jammu & Kashmir. Ishfaq and the team plan Kashmir and Ladakh holidays with clear routes and written quotations.',
    rows: [['A Kashmir company,'], ['close to'], ['your journey', 1]],
    lead: 'Kashmir and Ladakh holidays, planned with a team that lives in the valley.',
    cta: 'Talk to our team',
    stats: [['Pattan', 'Jammu & Kashmir'], ['157', 'Google reviews · 5.0★'], ['Ishfaq', '& the Travel Que team']],
    scenes: [
      { type: 'story', label: '( Our approach )', keys: 'pattan,clear,conversation,pace', sig: ['— Ishfaq & the Travel Que team', 'Explore · Discover · Experience'],
        text: 'Travel Que Holidays is based in Pattan, Jammu & Kashmir. A good holiday begins with a clear conversation: how much time you have, the places you want to see and the pace you enjoy. The itinerary brings those choices together with stays and transport you can review before booking.' },
      { type: 'grid', name: 'How we work', label: '( What we hold ourselves to )', h: ['Planned', 'the honest way'], xl: true, film: 14, items: [
        ['A Kashmir base', 'We help travellers plan holidays across Kashmir, Jammu and Ladakh, from a couple’s escape to family and group journeys.'],
        ['Honest planning', 'A clear route, a total quotation and written inclusions and exclusions. Seasonal experiences, special meals and optional activities are confirmed individually.'],
        ['Comfort at your pace', 'Share room preferences, children’s ages, walking comfort and interests early. They shape a proposal around your group, not a generic sightseeing list.'],
      ] },
      { type: 'voices' },
      { type: 'office', film: 21 },
    ],
    plan: { title: ['Ready to', 'see Kashmir?'], topic: 'a Kashmir trip' },
    next: 'contact', nextSub: 'Tell us your dates, group and travel style',
  },

  {
    slug: 'contact', name: 'Contact', kind: 'Travel Que', film: 12,
    title: 'Contact Travel Que Holidays — Plan Your Kashmir Holiday',
    desc: 'Send your dates and preferences for a clear Kashmir quotation. WhatsApp or call +91 788 940 1739, or visit the Travel Que Holidays office in Pattan.',
    rows: [['Let’s plan'], ['your Kashmir,'], ['together', 1]],
    lead: 'Send your dates and preferences for a clear quotation. Prefer to talk? Call or WhatsApp the team.',
    cta: 'Get my free quote',
    stats: [['WhatsApp', '+91 788 940 1739'], ['Pattan', 'Visit the office'], ['Free', 'Quote, no obligation']],
    scenes: [
      { type: 'story', label: '( Your trip starts here )', keys: 'dates,route,together', sig: ['No payment is taken here', 'Your quote has no obligation'],
        text: 'Share your dates, starting city and group. Tell us what matters most, so your route, hotels and travel pace can be discussed together.' },
      { type: 'steps', name: 'What happens next', label: '( After you write to us )', h: ['Four steps', 'to the valley'], film: 0, items: [
        ['Tell us your plan', 'Share dates, travellers, your starting city and interests on WhatsApp or by phone.'],
        ['Review your quote', 'Compare the proposed route, stays, services and total price. Ask for any missing inclusion or exclusion to be clarified.'],
        ['Confirm on agreed terms', 'Check the actual advance, balance deadline and cancellation conditions in your written quotation before payment.'],
        ['Prepare for your journey', 'Confirm arrival details, your trip contact and any final changes before travelling.'],
      ] },
      { type: 'office', film: 21 },
    ],
    plan: { title: ['Tell us', 'about your trip'], topic: 'a Kashmir trip' },
    next: '', nextSub: 'Back to where the film begins',
  },

  {
    slug: 'privacy', name: 'Privacy', kind: 'Travel Que', film: 4,
    title: 'Privacy Policy — Travel Que Holidays',
    desc: 'How Travel Que Holidays handles the trip details you share by WhatsApp, phone or email, and what this website stores in your browser.',
    rows: [['Your details,'], ['handled'], ['plainly', 1]],
    lead: 'What we receive when you ask for a quote, what we do with it, and what this website keeps in your browser.',
    cta: 'Ask us a question',
    stats: [['0', 'Forms sent to a server'], ['0', 'Tracking cookies'], ['27 Dec 2026', 'Last updated']],
    scenes: [
      { type: 'legal', label: '( Privacy policy )', updated: '27 December 2026', items: [
        ['Who we are', 'Travel Que Holidays, NH1A, Baramulla–Srinagar Road, opposite Industrial Training Institute, Pattan, Jammu & Kashmir 193121. Phone and WhatsApp +91 788 940 1739, email travelqueholidays@gmail.com.'],
        ['What this website collects', 'Nothing is sent from this website to a server of ours. The trip planner does not submit a form: it writes a WhatsApp message with your answers (destination, trip type, month, number of travellers, starting city) and opens WhatsApp, where you decide whether to send it.'],
        ['What you share with us', 'When you message, call or email us you share what you choose to: usually your name, phone number, travel dates, group size, starting city and preferences. Later, a booking may need traveller names, ID details for hotels and permits, and arrival information.'],
        ['How we use it', 'Only to answer your enquiry, prepare your itinerary and quotation, and arrange the hotels, transport and activities you confirm. We share the details a supplier needs (for example a hotel or driver) and nothing more. We do not sell your details or use them for unrelated advertising.'],
        ['How long we keep it', 'Enquiry conversations stay in our WhatsApp, phone and email accounts. Booking records are kept for as long as accounting and legal obligations require. Ask us and we will delete what we are not required to keep.'],
        ['Your browser', 'This website uses no tracking or advertising cookies and no analytics. It stores two small flags in your browser only to make the site feel smoother: one remembers you have seen the opening title sequence, the other carries the name of the page you are travelling to during a page change. Neither leaves your device.'],
        ['Third parties', 'WhatsApp (Meta), your phone or email provider and Google (for the reviews and map links) handle data under their own privacy policies when you use them. Fonts, films and images on this site are served from this website itself.'],
        ['Your choices', 'You can ask what we hold about you, ask us to correct it, or ask us to delete it, by WhatsApp, phone or email using the details above.'],
        ['Changes', 'If this policy changes, the date at the top of this page changes with it.'],
      ] },
    ],
    plan: { title: ['Questions', 'about your data?'], topic: 'a question about my data' },
    next: '', nextSub: 'Back to where the film begins',
  },
];

export const notFound = {
  slug: '404', name: 'Lost', kind: 'Off the map', film: 12, noindex: true,
  title: 'Page not found — Travel Que Holidays',
  desc: 'This page is not on our map of Kashmir.',
  rows: [['This road'], ['isn’t on'], ['our map', 1]],
  lead: 'The page you were looking for has moved or never existed. The valley is still where we left it.',
  cta: 'Plan a trip instead',
  stats: [['404', 'Page not found']],
  scenes: [],
  plan: { title: ['Ready to', 'see Kashmir?'], topic: 'a Kashmir trip' },
  next: '', nextSub: 'Back to where the film begins',
};

// Company pages (layout: plain). Content format: see the header of pages-dest.mjs.
// Facts only from travelqueholidays.com and the Google profile snapshot (24 Nov 2026).
// The person behind Travel Que is Ishfaq. Do not invent team bios, years, licences or numbers.

const co = (o) => ({ kind: 'Travel Que', layout: 'plain', ...o });

export const companyPages = [
  co({
    slug: 'reviews', name: 'Reviews', film: 7, noFilm: true,
    title: 'Travel Que Holidays Reviews: 5.0★ from 157 Travellers',
    desc: 'All 157 Google reviews of Travel Que Holidays, shown exactly as travellers wrote them. 5.0★ average. Search by name or keyword and read the originals on Google.',
    teaser: '157 Google reviews, shown exactly as travellers wrote them.',
    eyebrow: 'Google reviews · snapshot 24 November 2026',
    h1: '157 reviews. Real journeys, *in their own words*',
    lead: 'Every review on this page was written by a traveller on our Google Business Profile. We show short excerpts **exactly as written**, typos included, from a snapshot taken on 24 November 2026. Open any card to read the full review on Google.',
    cta: 'Plan your own trip',
    facts: [['Average rating', '5.0★ on Google'], ['Reviews', '157'], ['Largest group reviewed', '62 travellers'], ['Snapshot', '24 November 2026']],
    sections: [
      { id: 'all', nav: 'All reviews', h: 'Every review, *as written*', wide: true, blocks: [{ wall: true }] },
      { id: 'read', nav: 'How to read them', h: 'How to read *these reviews*', blocks: [
        'Google shortens long reviews in its listing, so many excerpts here end mid-sentence. We have not completed or corrected them. Star-only ratings with no text are listed too, because leaving them out would make the page look better than the record.',
        'Reviews describe past trips. They are not a promise that a particular hotel, vehicle or driver is available for your dates; that is confirmed in your own quotation. To see the places these travellers visited, start with our [Kashmir tour packages](/kashmir-tour-packages/).',
      ] },
    ],
    related: ['kashmir-tour-packages', 'group-holidays', 'about-us'],
    plan: { title: ['Ready to', 'write your own?'], topic: 'a Kashmir trip' },
  }),

  co({
    slug: 'gallery', name: 'Gallery', film: 14,
    filmCap: 'The Lidder valley, Pahalgam',
    title: 'Kashmir Photo & Video Gallery: Travel Que Holidays',
    desc: 'Short films from Srinagar, Gulmarg, Pahalgam, Sonamarg and the roads between: snow, lakes, waterfalls, gardens and mountain drives in every season.',
    teaser: 'Twenty-two short films from the valley, in snow and in green.',
    eyebrow: 'Gallery',
    h1: 'Kashmir on film: *snow, lakes and mountain roads*',
    lead: 'Twenty-two short films from across the valley: winter snow in Gulmarg, mornings on Dal Lake, waterfalls, the Lidder valley and the high roads. It is the same Kashmir your holiday will show you, in the season you choose. Tap any film to play it.',
    cta: 'Plan a trip here',
    noCta: true,
    sections: [
      { id: 'films', nav: 'The films', h: 'Twenty-two films, *one Kashmir*', wide: true, blocks: [{ sheet: true }] },
      { id: 'where', nav: 'Where they were filmed', h: 'Where these films *were made*', blocks: [
        { links: [
          ['Srinagar & Dal Lake', '/kashmir-srinagar/', 'The lake, the Boulevard and the gardens.'],
          ['Gulmarg', '/kashmir-gulmarg/', 'The gondola, the ski slopes and the pine forest in winter.'],
          ['Pahalgam', '/kashmir-pahalgam/', 'The Lidder river from the ground and from the air.'],
          ['Sonamarg', '/kashmir-sonamarg/', 'The pony trail and the Thajiwas glacier.'],
        ] },
        'Wondering which season matches the film you liked? See [the best time to visit Kashmir](/best-time-to-visit-kashmir/).',
      ] },
    ],
    related: ['best-time-to-visit-kashmir', 'kashmir-tour-packages', 'reviews'],
    plan: { title: ['See it', 'in person?'], topic: 'a Kashmir trip' },
  }),

  co({
    slug: 'about-us', name: 'Our story', film: 13,
    filmCap: 'A lone chinar by the saffron fields, Pampore',
    title: 'About Travel Que Holidays: A Kashmir Travel Company',
    desc: 'Travel Que Holidays is a travel company in Pattan, Jammu & Kashmir. Ishfaq and the team plan Kashmir holidays with clear routes and written quotes.',
    teaser: 'A travel company in Pattan, Kashmir, and how Ishfaq and the team plan a trip.',
    eyebrow: 'About Travel Que Holidays',
    h1: 'A Kashmir travel company, *close to your journey*',
    lead: 'Travel Que Holidays is based in **Pattan, Jammu & Kashmir**, on the road between Srinagar and Baramulla. Ishfaq and the team help travellers plan holidays across Kashmir, from a couple’s escape to family and group journeys, with a clear route and one written quotation.',
    cta: 'Talk to our team',
    facts: [['Based in', 'Pattan, Jammu & Kashmir'], ['Google rating', '5.0★ from 157 reviews'], ['Led by', 'Ishfaq & the Travel Que team'], ['Motto', 'Explore · Discover · Experience']],
    sections: [
      { id: 'approach', nav: 'Our approach', h: 'Our *approach*', blocks: [
        'A good holiday begins with a clear conversation: how much time you have, the places you want to see and the pace you enjoy. The itinerary we propose brings those choices together with accommodation and transport details you can review before booking.',
        'We live where you are going. That is useful in small ways that matter on a trip: knowing how long a drive really takes in January, which outings depend on a local taxi, and what to do when the weather closes a road.',
        { quote: ['TravelQue is one of the best in Kashmir.', 'Kunal Sonawane'] },
      ] },
      { id: 'how', nav: 'How we work', h: 'What we *hold ourselves to*', blocks: [
        { cards: [
          ['Honest planning', 'A clear route, a total quotation and written inclusions and exclusions. Seasonal experiences, special meals and optional activities are confirmed individually.', '01'],
          ['Comfort at your pace', 'Share room preferences, children’s ages, walking comfort and interests early. They shape a proposal around your group, not a generic sightseeing list.', '02'],
          ['No promises we cannot keep', 'Snow, clear views and open roads are never guaranteed in the mountains. We tell you what depends on the weather before you book.', '03'],
        ] },
      ] },
      { id: 'plan', nav: 'What we plan', h: 'What we *plan*', blocks: [
        { links: [
          ['Kashmir tour packages', '/kashmir-tour-packages/', 'Every route, compared by duration and travel style.'],
          ['Kashmir Classic · 5 nights / 6 days', '/kashmir-classic-5-nights-6-days/', 'Srinagar, Gulmarg, Sonamarg and Pahalgam.'],
          ['Honeymoons', '/kashmir-honeymoon/', 'A slower rhythm for two.'],
          ['Family holidays', '/family-holidays/', 'Planned around children and senior citizens.'],
          ['Group tours', '/group-holidays/', 'Ten travellers or more.'],
        ] },
      ] },
      { id: 'office', nav: 'Visit us', h: 'Visit our *Kashmir office*', blocks: [{ office: true }] },
    ],
    faqTitle: 'About Travel Que: common questions',
    faq: [
      ['Where is Travel Que Holidays based?', 'In Pattan, Jammu & Kashmir, on NH1A between Srinagar and Baramulla, opposite the Industrial Training Institute. Please call before visiting the office.'],
      ['Who runs Travel Que Holidays?', 'Ishfaq leads the team. Travellers mention him by name in several of our Google reviews.'],
      ['How do I know the reviews are genuine?', 'They are on our public Google Business Profile, and our [reviews page](/reviews/) links to it. We show excerpts exactly as written, including star-only ratings.'],
      ['Do you plan trips outside Kashmir?', 'Kashmir is our main work. We also discuss Katra for a Vaishno Devi visit combined with Kashmir, and Ladakh; ask us what is feasible for your dates.'],
    ],
    related: ['reviews', 'kashmir-tour-packages', 'contact'],
    plan: { title: ['Ready to', 'see Kashmir?'], topic: 'a Kashmir trip' },
  }),

  co({
    slug: 'contact', name: 'Contact', film: 12, noFilm: true,
    title: 'Contact Travel Que Holidays: Plan Your Kashmir Holiday',
    desc: 'Send your dates and preferences for a clear Kashmir quotation. WhatsApp or call +91 788 940 1739, or visit the Travel Que Holidays office in Pattan, Kashmir.',
    teaser: 'WhatsApp, phone, email and the office in Pattan.',
    eyebrow: 'Contact',
    h1: 'Let’s plan your Kashmir, *together*',
    lead: 'Send your dates, starting city and group, and tell us what matters most. We reply with a route and a clear quotation. The fastest way to reach us is **WhatsApp or a call on [+91 788 940 1739](tel:+917889401739)**.',
    cta: 'Get my free quote',
    facts: [['WhatsApp & phone', '+91 788 940 1739'], ['Email', 'travelqueholidays@gmail.com'], ['Office', 'Pattan, Jammu & Kashmir'], ['Cost of a quote', 'Free, no obligation']],
    sections: [
      { id: 'office', nav: 'Office', h: 'Find us *in Pattan*', blocks: [{ office: true }] },
      { id: 'send', nav: 'What to send', h: 'What to send for *an accurate quote*', blocks: [
        { ol: [
          'Your travel dates, or the month if they are flexible.',
          'The number of adults and children, with the children’s ages.',
          'The city you are travelling from, and flight times if booked.',
          'The kind of trip: honeymoon, family, friends or a larger group.',
          'Your preferred hotel level and whether you would like a houseboat night.',
          'Anything that matters to you: snow, the gondola, a slow pace, dietary needs, walking comfort.',
        ] },
      ] },
      { id: 'next', nav: 'What happens next', h: 'What happens *after you write*', blocks: [
        { steps: [
          ['Tell us your plan', 'Share dates, travellers, your starting city and interests on WhatsApp or by phone.'],
          ['Review your quote', 'Compare the proposed route, stays, services and total price. Ask for any missing inclusion or exclusion to be clarified.'],
          ['Confirm on agreed terms', 'Check the actual advance, balance deadline and cancellation conditions in your written quotation before payment.'],
          ['Prepare for your journey', 'Confirm arrival details, your trip contact and any final changes before travelling.'],
        ] },
        { note: 'No payment is taken on this website. The planner below writes a WhatsApp message with your answers; you decide whether to send it. See our [privacy policy](/privacy/).' },
      ] },
    ],
    faqTitle: 'Contacting us: common questions',
    faq: [
      ['What is the quickest way to get a quote?', 'WhatsApp +91 788 940 1739 with your dates, number of travellers and starting city. You can also use the planner on this page, which prepares that message for you.'],
      ['Is the quote free?', 'Yes. A quotation is free and carries no obligation to book.'],
      ['Can I visit the office?', 'Yes. We are on NH1A, Baramulla–Srinagar Road, opposite the Industrial Training Institute in Pattan. Please call first so someone is there to meet you.'],
    ],
    related: ['kashmir-tour-packages', 'kashmir-travel-guide', 'about-us'],
    plan: { title: ['Tell us', 'about your trip'], topic: 'a Kashmir trip' },
  }),

  co({
    slug: 'privacy', name: 'Privacy', film: 4, noFilm: true, noCta: true,
    title: 'Privacy Policy: Travel Que Holidays',
    desc: 'How Travel Que Holidays handles the trip details you share by WhatsApp, phone or email, and what this website stores in your browser.',
    teaser: 'How your enquiry details are handled.',
    eyebrow: 'Privacy policy · last updated 29 December 2026',
    h1: 'Your details, *handled plainly*',
    lead: 'What we receive when you ask for a quote, what we do with it, and what this website keeps in your browser.',
    cta: 'Ask us a question',
    sections: [
      { id: 'policy', nav: 'Policy', h: 'Privacy *policy*', blocks: [
        { steps: [
          ['Who we are', 'Travel Que Holidays, NH1A, Baramulla–Srinagar Road, opposite Industrial Training Institute, Pattan, Jammu & Kashmir 193121. Phone and WhatsApp +91 788 940 1739, email travelqueholidays@gmail.com.'],
          ['What this website collects', 'Nothing is sent from this website to a server of ours. The trip planner does not submit a form: it writes a WhatsApp message with your answers (destination, trip type, month, number of travellers, starting city and, if you add it, your name) and opens WhatsApp, where you decide whether to send it.'],
          ['What you share with us', 'When you message, call or email us you share what you choose to: usually your name, phone number, travel dates, group size, starting city and preferences. Later, a booking may need traveller names, ID details for hotels and permits, and arrival information.'],
          ['How we use it', 'Only to answer your enquiry, prepare your itinerary and quotation, and arrange the hotels, transport and activities you confirm. We share the details a supplier needs (for example a hotel or driver) and nothing more. We do not sell your details or use them for unrelated advertising.'],
          ['How long we keep it', 'Enquiry conversations stay in our WhatsApp, phone and email accounts. Booking records are kept for as long as accounting and legal obligations require. Ask us and we will delete what we are not required to keep.'],
          ['Your browser', 'This website uses no tracking or advertising cookies and no analytics. The home page stores two small flags in your browser only to make it feel smoother: one remembers that you have seen the opening title sequence, the other carries the name of the page you are moving to during a page change. Neither leaves your device.'],
          ['Third parties', 'WhatsApp (Meta), your phone or email provider and Google (for the reviews and map links) handle data under their own privacy policies when you use them. Fonts, films and images on this site are served from this website itself.'],
          ['Your choices', 'You can ask what we hold about you, ask us to correct it, or ask us to delete it, by WhatsApp, phone or email using the details above.'],
          ['Changes', 'If this policy changes, the date at the top of this page changes with it.'],
        ] },
      ] },
    ],
    related: [],
    plan: { title: ['Questions', 'about your data?'], topic: 'a question about my data' },
  }),
];

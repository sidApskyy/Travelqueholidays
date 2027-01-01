// All page content except the home page. Facts come from travelqueholidays.com (snapshot Nov 2026)
// and the verified fact sheet in site/SEO.md. Do not invent prices, hotels, guarantees or team details.
// Pages live in four files; the content format is documented at the top of pages-dest.mjs.
import { destPages } from './pages-dest.mjs';
import { tourPages } from './pages-tours.mjs';
import { guidePages } from './pages-guides.mjs';
import { companyPages } from './pages-company.mjs';

// tour cards (the `tours` block) and the home page journal use these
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

export const pages = [...guidePages, ...tourPages, ...destPages, ...companyPages];

export const notFound = {
  slug: '404', name: 'Page not found', kind: 'Travel Que', layout: 'plain', film: 12, noindex: true,
  title: 'Page not found: Travel Que Holidays',
  desc: 'This page is not on our map of Kashmir.',
  eyebrow: 'Error 404',
  h1: 'This road isn’t *on our map*',
  lead: 'The page you were looking for has moved or never existed. The valley is still where we left it.',
  cta: 'Plan a trip instead',
  sections: [
    { id: 'go', nav: 'Where to go', h: 'Try one of *these*', blocks: [
      { links: [
        ['Home', '/', 'Start from the beginning.'],
        ['Kashmir tour packages', '/kashmir-tour-packages/', 'Every route, compared by duration.'],
        ['Best time to visit Kashmir', '/best-time-to-visit-kashmir/', 'Month-by-month weather.'],
        ['Contact', '/contact/', 'WhatsApp, phone and the office in Pattan.'],
      ] },
    ] },
  ],
  related: [],
  plan: { title: ['Ready to', 'see Kashmir?'], topic: 'a Kashmir trip' },
};

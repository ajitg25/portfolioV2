export interface BrandPost {
  url: string;
  /** Optional short label, e.g. a date or "Launch thread". */
  label?: string;
}

export interface Brand {
  name: string;
  domain: string;
  /** Paid posts done for this brand; add new links here. */
  posts: BrandPost[];
}

export const BRANDS: Brand[] = [
  {
    name: 'Thita',
    domain: 'thita.ai',
    posts: [
      { url: 'https://x.com/unfiltered_ajit/status/2123769610667270309' },
      { url: 'https://x.com/unfiltered_ajit/status/2061834700315070961' },
      { url: 'https://x.com/unfiltered_ajit/status/2106028889709711464' },
    ],
  },
  {
    name: 'Videngineer',
    domain: 'videngineer.com',
    posts: [{ url: 'https://x.com/unfiltered_ajit/status/2116138376013533358' }],
  },
  {
    name: 'Fetchsandbox',
    domain: 'fetchsandbox.com',
    posts: [{ url: 'https://x.com/unfiltered_ajit/status/2063955049735438663' }],
  },
  {
    name: 'tinyhumans',
    domain: 'tinyhumans.ai',
    posts: [{ url: 'https://x.com/unfiltered_ajit/status/2068062502240547246' }],
  },
  {
    name: 'Xpoz',
    domain: 'xpoz.ai',
    posts: [
      { url: 'https://x.com/unfiltered_ajit/status/2018716433107259726' },
      { url: 'https://x.com/unfiltered_ajit/status/2057311437257945313' },
    ],
  },
  {
    name: 'AISA',
    domain: 'aisa.one',
    posts: [{ url: 'https://x.com/unfiltered_ajit/status/2127354334572872188' }],
  },
  {
    name: 'Adaption Labs',
    domain: 'adaptionlabs.ai',
    posts: [{ url: 'https://x.com/unfiltered_ajit/status/2127737481915445580' }],
  },
  {
    name: 'Octen',
    domain: 'octen.ai',
    posts: [{ url: 'https://x.com/unfiltered_ajit/status/2125851666847240654' }],
  },
  {
    name: 'Google Labs',
    domain: 'labs.google.com',
    posts: [{ url: 'https://x.com/unfiltered_ajit/status/2128581695184183732' }],
  },
];

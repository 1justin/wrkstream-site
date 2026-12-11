// Single source of truth for the Solutions landing pages: contact paths,
// pricing switches and package contents. Change values here, not in pages.

export const SITE_URL = 'https://www.wrkstream.com';
export const BOOKING_URL = 'https://tidycal.com/cjmayer/15-minute-intro';

/**
 * Audience-specific TidyCal events. Pages fall back to BOOKING_URL when one is
 * null. Each event should redirect after booking to the matching thank-you
 * page under /solutions/booked (set in TidyCal, not here).
 */
export const BOOKING = {
  carrier: 'https://tidycal.com/cjmayer/carrier-partnership-conversation' as string | null,
  agency: 'https://tidycal.com/cjmayer/agency-growth-conversation' as string | null,
  environmental: 'https://tidycal.com/cjmayer/tech-partner-discovery-call' as string | null,
  seniorLiving: 'https://tidycal.com/cjmayer/project-move-in-discovery' as string | null,
  /** Digital Experiences introductions. null = the general 15-minute intro. */
  digital: null as string | null,
};
export const CONTACT_EMAIL = 'justin@wrkstream.com';

/*
 * Pricing switches.
 *
 * publish: true  -> the price is shown on the live site.
 * publish: false -> production shows "scoped on a call" instead of a number.
 *                   In local development the provisional price is still
 *                   shown, marked as a draft, so it can be reviewed.
 *
 * Agency package prices are published (approved Dec 2026).
 * Workshop prices match what the homepage already publishes.
 * The assessment range comes from the v2 concept (Dec 2026).
 */
export const PRICING = {
  agencyPackages: { publish: true },
  workshops: { publish: true },
  assessment: { publish: true },
} as const;

export type PriceMode = 'published' | 'draft' | 'hidden';

export function priceMode(publish: boolean): PriceMode {
  if (publish) return 'published';
  return process.env.NODE_ENV === 'production' ? 'hidden' : 'draft';
}

export const usd = (n: number) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

// Proposed payment schedules for local review. All cover the same 12-month
// engagement; monthly/quarterly describe payment frequency, not cancellation.
export const SYSTEM_PAYMENT_OPTIONS = [
  { id: 'annual', label: 'Paid annually', amount: 14995, payments: 1 },
  { id: 'monthly', label: 'Paid monthly', amount: 1400, payments: 12 },
  { id: 'quarterly', label: 'Paid quarterly', amount: 4000, payments: 4 },
] as const;
export type AgencyPaymentOption = typeof SYSTEM_PAYMENT_OPTIONS[number];
export const paymentTotal = (option: AgencyPaymentOption) => option.amount * option.payments;

export type AgencyPackage = {
  id: string;
  tag: string;
  name: string;
  price: number;
  cadence: string;
  summary: string;
  featured?: boolean;
  /** Small label sitting on the card's top border, e.g. "Most popular". */
  badge?: string;
  rows: { growth: string; website: string; discovery: string; tech: string; ai: string; advisory: string };
};

export const PACKAGE_ROWS: { key: keyof AgencyPackage['rows']; label: string }[] = [
  { key: 'growth', label: 'Growth intelligence' },
  { key: 'website', label: 'Website' },
  { key: 'discovery', label: 'Search + discovery' },
  { key: 'tech', label: 'Technology + operations' },
  { key: 'ai', label: 'AI enablement' },
  { key: 'advisory', label: 'Advisory' },
];

export const AGENCY_PACKAGES: AgencyPackage[] = [
  {
    id: 'blueprint',
    tag: 'Foundation',
    name: 'Growth Blueprint',
    price: 1995,
    cadence: 'One-month project',
    summary: 'Know where your next customers are and what to fix first.',
    rows: {
      growth: 'Book and carrier-appetite assessment with a starter prospect list',
      website: 'Two-page starter site or refresh of your current one',
      discovery: 'Search, AI-search and business-listing readiness review',
      tech: 'Recommendations for the tools you already use',
      ai: 'Readiness review and tool recommendations',
      advisory: 'Roadmap working session',
    },
  },
  {
    id: 'accelerator',
    tag: 'Build the engine',
    name: 'Growth Accelerator',
    price: 4995,
    cadence: 'Up to three-month project',
    summary: 'Put the pieces in place to win new business and grow accounts.',
    rows: {
      growth: 'Expanded prospect list plus a cross-sell campaign for your book',
      website: 'Expanded custom site with pages for your target markets',
      discovery: 'Search and AI-search foundations, listings and analytics',
      tech: 'AMS/CRM assessment and one scoped automation',
      ai: 'Workspace setup with initial training and usage guidelines',
      advisory: 'Project-based guidance throughout',
    },
  },
  {
    id: 'system',
    tag: 'Ongoing partnership',
    name: 'Growth System',
    price: SYSTEM_PAYMENT_OPTIONS[0].amount,
    cadence: '12-month engagement',
    summary: 'A growth partner that keeps the engine tuned all year.',
    featured: true,
    rows: {
      growth: 'Everything in Accelerator, plus a quarterly intelligence refresh',
      website: 'Defined, managed website enhancements',
      discovery: 'Ongoing monitoring and review',
      tech: 'Technology roadmap with defined quarterly improvements',
      ai: 'Ongoing evaluation and enablement',
      advisory: 'Monthly strategy meeting',
    },
  },
];

/*
 * Agency explainer video. Until `src` is set, production shows nothing and
 * local development shows a placeholder so the layout can be reviewed.
 * Put the file in /public (e.g. /video/agency-growth.mp4) or use a full URL.
 * `captions` is a WebVTT file; include one, as the video is voiceover-led.
 */
export const AGENCY_VIDEO: { src: string | null; poster: string | null; captions: string | null; length: string } = {
  src: '/video/agency-growth.mp4',
  poster: '/video/agency-growth-poster.jpg',
  captions: '/video/agency-growth.vtt',
  length: 'About 1 minute',
};

/** Project Move In explainer (rendered from video/, MoveInExplainer). */
export const MOVE_IN_VIDEO: { src: string | null; poster: string | null; captions: string | null; length: string } = {
  src: '/video/project-move-in.mp4',
  poster: '/video/project-move-in-poster.jpg',
  captions: '/video/project-move-in.vtt',
  length: 'About 1.5 minutes',
};

/** Environmental + waste explainer (rendered from video/, EnvironmentalExplainer). */
export const ENV_VIDEO: { src: string | null; poster: string | null; captions: string | null; length: string } = {
  src: '/video/environmental-waste.mp4',
  poster: '/video/environmental-waste-poster.jpg',
  captions: '/video/environmental-waste.vtt',
  length: 'About 75 seconds',
};

/**
 * Trellis industry-innovation section on the environmental + waste page.
 * publish: false -> hidden on the live site, shown as a draft locally.
 * Flip to true when Trellis is ready to be introduced publicly.
 */
export const TRELLIS = { publish: false };

export const WORKSHOP_FORMATS = [
  { id: 'half', name: 'Half-day workshop', from: 6000, line: 'One focused decision or opportunity, explored and resolved.' },
  { id: 'full', name: 'Full-day workshop', from: 10000, line: 'Deeper cross-functional alignment, ending in an action plan.' },
];

/** Fixed-fee business assessment. The fee within the range is agreed before work starts. */
export const ASSESSMENT = { min: 3500, max: 7500, weeks: 3 };

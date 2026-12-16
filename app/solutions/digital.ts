// Digital Experiences: the single place to change offerings, prices, service
// limits and lists for /solutions/digital-experiences and its intake form.
// Pages read from here; change values here, not in page copy.
//
// Prices are STARTING prices, not fixed quotes. Final scope and pricing are
// confirmed in writing after the intake and scope conversation.

export type OfferingId = 'launch' | 'elevation' | 'transformation';
export type MomentId = 'starting' | 'growing' | 'reimagining' | 'innovating';
export type PlanId = 'essentials' | 'intelligence' | 'partner';

export type Offering = {
  id: OfferingId;
  name: string;
  from: number;
  tagline: string;
  forWho: string;
  deliverables: string[];
  cta: string;
  /** Portfolio slug that shows this kind of work, if any. */
  example?: string;
  featured?: boolean;
};

export const OFFERINGS: Offering[] = [
  {
    id: 'launch',
    name: 'Digital Launch',
    from: 2500,
    tagline: 'Establish',
    forWho: 'For businesses and professionals establishing their digital presence.',
    deliverables: [
      'Focused business positioning and messaging',
      'Professional website',
      'Refinement of your existing visual identity',
      'Contact forms and booking integration',
      'Search indexing and analytics foundations',
    ],
    cta: 'Start Your Launch',
    example: 'temple-22',
  },
  {
    id: 'elevation',
    name: 'Digital Elevation',
    from: 5000,
    tagline: 'Elevate',
    forWho: 'For established businesses that know their digital presence could be significantly better.',
    deliverables: [
      'Assessment of your current digital presence',
      'Positioning and customer experience improvements',
      'Website redesign or modernization',
      'Enhanced creative assets and storytelling',
      'Business tool integrations',
      'Discoverability and performance improvements',
    ],
    cta: 'Elevate Your Business',
    featured: true,
  },
  {
    id: 'transformation',
    name: 'Digital Transformation',
    from: 10000,
    tagline: 'Transform',
    forWho: 'For businesses repositioning, expanding or creating entirely new customer experiences.',
    deliverables: [
      'Business and digital experience strategy',
      'Comprehensive website or interactive experience',
      'Advanced creative production',
      'Connected business systems',
      'Custom workflows and automation',
      'Launch campaign infrastructure',
      'Specialist collaboration where required',
    ],
    cta: 'Explore Your Transformation',
    example: 'goose-hill',
  },
];

/** Shown with the project offerings, wherever prices appear. */
export const OFFERING_TERMS =
  'Starting prices, not fixed quotes. Final scope and pricing depend on complexity, requirements, integrations and specialist involvement, and are confirmed in writing before work begins. Complex brand identity systems, custom applications, advanced integrations and third-party costs (such as domains, hosting, software subscriptions and stock or licensed media) may be scoped separately.';

export type Plan = {
  id: PlanId;
  name: string;
  price: number;
  /** Shown after the price, e.g. "/year". */
  per: string;
  /** "Starting at" instead of a flat price. */
  startingAt?: boolean;
  summary: string;
  includes: string[];
  featured?: boolean;
};

export const PLANS: Plan[] = [
  {
    id: 'essentials',
    name: 'Digital Essentials',
    price: 400,
    per: '/year',
    summary: 'Keep your website online, current and healthy.',
    includes: ['Standard website hosting', 'Basic technical maintenance', 'Availability and technical health monitoring'],
  },
  {
    id: 'intelligence',
    name: 'Digital Intelligence',
    price: 299,
    per: '/month',
    summary: 'Know how your digital presence is performing and what to improve next.',
    includes: [
      'Website performance monitoring',
      'Search visibility and keyword tracking',
      'Automated performance summaries',
      'AI-assisted insights and recommendations',
      'Prioritized improvement opportunities',
      'Publishing of content you supply, within an agreed monthly scope',
    ],
    featured: true,
  },
  {
    id: 'partner',
    name: 'Digital Partner',
    price: 999,
    per: '/month',
    startingAt: true,
    summary: 'A defined amount of ongoing improvement, with people in the loop.',
    includes: [
      'Everything in Digital Intelligence',
      'Human-reviewed strategic recommendations',
      'Defined monthly website improvement capacity',
      'Quarterly strategic reviews',
      'Ongoing digital experience guidance',
      'Access to campaign and creative services, scoped as needed',
    ],
  },
];

export const PLAN_TERMS =
  'Plans have defined limits, agreed in writing. None include unlimited changes, unlimited creative production or unlimited support. Larger projects, campaigns, substantial creative production, third-party costs and specialist services are priced separately.';

export const MOMENTS: { id: MomentId; name: string; body: string; example?: string; offering: OfferingId }[] = [
  { id: 'starting', name: 'Starting', body: 'You’re launching a business and need to establish credibility, attract customers and create your digital presence.', example: 'temple-22', offering: 'launch' },
  { id: 'growing', name: 'Growing', body: 'Your business has evolved, but your digital presence hasn’t kept pace with your ambitions.', offering: 'elevation' },
  { id: 'reimagining', name: 'Reimagining', body: 'You’re changing your positioning, business model, audience or customer experience.', example: 'goose-hill', offering: 'transformation' },
  { id: 'innovating', name: 'Innovating', body: 'You have an idea for a new digital product or interactive experience and need a partner to bring it to life.', example: 'universe-companion', offering: 'transformation' },
];

export const CAPABILITIES: { id: string; name: string; body: string }[] = [
  { id: 'position', name: 'Position & differentiate', body: 'Business positioning, messaging, creative direction and customer experience strategy.' },
  { id: 'design', name: 'Design & build', body: 'Professional websites, interactive experiences, digital products and customer journeys.' },
  { id: 'create', name: 'Create & elevate', body: 'Digital brand assets, promotional videos, motion graphics, AI-enhanced photography and visual storytelling.' },
  { id: 'connect', name: 'Connect & automate', body: 'CRM systems, booking platforms, lead capture, integrations and automated workflows.' },
  { id: 'discover', name: 'Discover & measure', body: 'SEO, AEO, search indexing, analytics, keyword monitoring and performance insights.' },
  { id: 'grow', name: 'Enable growth', body: 'Campaign infrastructure, landing pages, B2B prospect research, audience intelligence and lead generation systems.' },
];

/** Shapes the intake form's options. */
export const OBJECTIVES = [
  'Look more credible and professional',
  'Attract more of the right customers',
  'Tell our story more clearly',
  'Connect our tools and automate follow-up',
  'Get found in search and AI answers',
  'Understand what’s working',
  'Launch something new',
];

export const ASSETS = ['Logo', 'Brand guidelines', 'Professional photography', 'Video', 'Existing website content', 'Not much yet'];

export const INTEGRATIONS = ['CRM', 'Booking or scheduling', 'Email marketing', 'Payments or e-commerce', 'Forms and lead routing', 'Analytics', 'Not sure yet'];

export const TIMING = ['As soon as possible', 'In the next 1 to 3 months', 'In 3 to 6 months', 'Just exploring'];

export const ASSESSMENT_AREAS = [
  ['Positioning and messaging', 'Is it immediately clear who you serve and why you’re the right choice?'],
  ['Visual experience', 'Does the design reflect the quality of your business?'],
  ['Customer journey', 'How easily can someone go from interested to in touch?'],
  ['Search discoverability', 'Can Google, Bing and AI assistants find and understand you?'],
  ['Systems connectivity', 'Do inquiries flow into the tools you use, or get re-typed?'],
  ['Technical performance', 'Speed, mobile experience, accessibility and site health.'],
] as const;

/**
 * Digital Experiences explainer. Until `src` is set, production hides the
 * video and local development shows a labeled placeholder.
 */
export const DX_VIDEO: { src: string | null; poster: string | null; captions: string | null; length: string } = {
  src: '/video/digital-experiences.mp4',
  poster: '/video/digital-experiences-poster.jpg',
  captions: '/video/digital-experiences.vtt',
  length: 'About 85 seconds',
};

/** Intake types that the inquiry endpoint accepts. */
export const INQUIRY_TYPES = {
  project: 'Project inquiry',
  assessment: 'Digital opportunity assessment',
  partnership: 'Agency partnership',
  plan: 'Ongoing support',
} as const;
export type InquiryType = keyof typeof INQUIRY_TYPES;

export type InquiryInitial = { type?: InquiryType; offering?: OfferingId; moment?: MomentId; plan?: PlanId };

/** Reads intake defaults from the URL, keeping only values the form knows. */
export function readInitial(q: Record<string, string | string[] | undefined>): InquiryInitial {
  const v = (k: string) => (typeof q[k] === 'string' ? (q[k] as string) : undefined);
  return {
    type: (Object.keys(INQUIRY_TYPES) as InquiryType[]).find((t) => t === v('type')),
    offering: OFFERINGS.find((o) => o.id === v('offering'))?.id,
    moment: MOMENTS.find((m) => m.id === v('moment'))?.id,
    plan: PLANS.find((p) => p.id === v('plan'))?.id,
  };
}

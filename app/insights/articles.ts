// Single source of truth for Insights articles: what exists, who wrote it and
// when it goes live. Article bodies live in ./content/<slug>.tsx and are
// registered in ./content/index.ts.
//
// Publishing works by date. An article with status 'scheduled' appears on the
// site (pages, navigation, sitemap) once publishAt has passed. No deploy is
// needed on the day: pages re-check the clock about once an hour.
// status 'draft' never appears on the live site, whatever the date.
// Local development and Vercel preview deployments show everything, marked
// with a "Scheduled" or "Draft" badge, so pieces can be reviewed early.

export const AUTHORS = {
  'justin-mayer': {
    name: 'Justin Mayer',
    role: 'Founder, WRKSTREAM',
    url: '/about#justin-mayer',
    // Shown under every article. Keep it about the reader, not a résumé.
    bio: 'founded WRKSTREAM, a Chicago-based product and venture studio. He has built products for businesses in a range of industries, and he loves helping people put great products and great businesses into the world, whether the idea is his own or a client’s. In short, Justin just loves building cool stuff.',
    personId: 'https://www.wrkstream.com/#justin-mayer',
  },
} as const;
export type AuthorId = keyof typeof AUTHORS;

/** Where the article sends a reader who wants help. See components.tsx. */
export type CtaKind = 'agency' | 'harboriq' | 'assessment' | 'advisory' | 'digital';

export type ArticleMeta = {
  /** Editorial queue ID from the Resources strategy, or 'M-xx' for founder topics. */
  id: string;
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  /** The short answer shown under the headline and quoted on cards. */
  dek: string;
  format: 'Guide' | 'Comparison' | 'Perspective';
  industry: 'insurance' | 'all';
  topics: string[];
  author: AuthorId;
  status: 'scheduled' | 'draft';
  /** ISO time with offset. 6am Central keeps the date right for U.S. readers. */
  publishAt: string;
  /** Set when facts are re-checked after publication. */
  reviewedAt?: string;
  minutes: number;
  primaryQuery: string;
  cta: CtaKind;
  related: string[];
  /** Commercial relationship a reader should know about, shown near the top. */
  disclosure?: string;
};

const HARBORIQ_DISCLOSURE = 'WRKSTREAM builds and operates HarborIQ. We say so wherever it comes up, and we point out where another tool is the better fit.';

export const ARTICLES: ArticleMeta[] = [
  {
    id: '08',
    slug: 'insurance-agency-technology-assessment',
    title: 'What is a technology assessment for an insurance agency?',
    seoTitle: 'Insurance Agency Technology Assessment: What It Covers | WRKSTREAM',
    description: 'What an agency technology assessment looks at, what you get back, what it costs and how to run a basic one yourself in an afternoon.',
    dek: 'It is a structured look at the software you pay for, how leads and renewals move through it, and what to fix first. A good one covers marketing as well as the AMS.',
    format: 'Guide',
    industry: 'insurance',
    topics: ['Technology planning'],
    author: 'justin-mayer',
    status: 'scheduled',
    publishAt: '2026-12-16T06:00:00-06:00',
    minutes: 7,
    primaryQuery: 'insurance agency technology assessment',
    cta: 'assessment',
    related: ['crm-vs-ams-insurance-agency', 'hawksoft-vs-ezlynx-vs-applied-epic', 'build-vs-buy-software'],
  },
  {
    id: '03',
    slug: 'crm-vs-ams-insurance-agency',
    title: 'Does your agency need a CRM if it already has an AMS?',
    seoTitle: 'CRM vs. AMS: Does an Insurance Agency Need Both? | WRKSTREAM',
    description: 'An AMS keeps the record of policies you have written. A CRM tracks the business you have not won yet. Here is how to tell whether your agency needs both.',
    dek: 'If prospects and follow-ups live in a spreadsheet or in a producer’s head, yes. If your AMS already tracks them and your team uses it, probably not yet.',
    format: 'Guide',
    industry: 'insurance',
    topics: ['CRM', 'AMS'],
    author: 'justin-mayer',
    status: 'scheduled',
    publishAt: '2026-12-18T06:00:00-06:00',
    minutes: 6,
    primaryQuery: 'CRM vs AMS insurance agency',
    cta: 'harboriq',
    related: ['best-crm-independent-insurance-agencies', 'hawksoft-vs-ezlynx-vs-applied-epic', 'insurance-agency-technology-assessment'],
    disclosure: HARBORIQ_DISCLOSURE,
  },
  {
    id: '02',
    slug: 'best-crm-independent-insurance-agencies',
    title: 'The best CRMs for independent insurance agencies in 2027',
    seoTitle: 'Best CRM for Independent Insurance Agencies (2027) | WRKSTREAM',
    description: 'Seven CRMs for independent agencies compared on what they do, what they connect to and who owns them, including HarborIQ, AgencyZoom and GoHighLevel.',
    dek: 'Monthly price is the last thing to compare. Look first at what each CRM does, what it plugs into and who owns the company. We build HarborIQ, and we say when AgencyZoom or GoHighLevel fits better.',
    format: 'Comparison',
    industry: 'insurance',
    topics: ['CRM', 'Software selection'],
    author: 'justin-mayer',
    status: 'scheduled',
    publishAt: '2026-12-21T06:00:00-06:00',
    minutes: 9,
    primaryQuery: 'best CRM for independent insurance agencies',
    cta: 'harboriq',
    related: ['crm-vs-ams-insurance-agency', 'hawksoft-vs-ezlynx-vs-applied-epic', 'build-vs-buy-software'],
    disclosure: HARBORIQ_DISCLOSURE,
  },
  {
    id: '01',
    slug: 'hawksoft-vs-ezlynx-vs-applied-epic',
    title: 'HawkSoft vs. EZLynx vs. Applied Epic: which AMS fits your agency?',
    seoTitle: 'HawkSoft vs. EZLynx vs. Applied Epic for Independent Agencies | WRKSTREAM',
    description: 'Compare three agency management systems using your own workflows, migration costs and carrier requirements, with a scorecard to take into each demo.',
    dek: 'Ask each vendor to run the same three jobs with a sample account, then run them in the system you have now. If the scorecard says switch, hand the move to someone else and keep running your agency.',
    format: 'Comparison',
    industry: 'insurance',
    topics: ['AMS', 'Software selection'],
    author: 'justin-mayer',
    status: 'scheduled',
    publishAt: '2026-12-23T06:00:00-06:00',
    minutes: 9,
    primaryQuery: 'HawkSoft vs EZLynx vs Applied Epic',
    cta: 'agency',
    related: ['crm-vs-ams-insurance-agency', 'insurance-agency-technology-assessment', 'best-crm-independent-insurance-agencies'],
  },
  {
    id: '34',
    slug: 'seo-ai-search-insurance-agencies',
    title: 'SEO and AI search for insurance agencies: how to get found for what you sell',
    seoTitle: 'SEO and AI Search for Insurance Agencies | WRKSTREAM',
    description: 'How an independent agency shows up in Google, Bing and ChatGPT: which pages to write, how to structure the site and where to submit it.',
    dek: 'Write one page for each thing you want to be found for, in the words a customer would use, and make sure Google, Bing and OpenAI’s crawler can read it.',
    format: 'Guide',
    industry: 'insurance',
    topics: ['Search', 'AI search', 'Websites'],
    author: 'justin-mayer',
    status: 'scheduled',
    publishAt: '2026-12-25T06:00:00-06:00',
    minutes: 8,
    primaryQuery: 'SEO for insurance agencies',
    cta: 'agency',
    related: ['insurance-agency-website-leads', 'insurance-agency-technology-assessment', 'crm-vs-ams-insurance-agency'],
  },
  {
    id: '06',
    slug: 'insurance-agency-website-leads',
    title: 'Why isn’t your insurance agency website generating leads?',
    seoTitle: 'Why Your Insurance Agency Website Isn’t Generating Leads | WRKSTREAM',
    description: 'A 20-minute test for an agency website: send yourself a quote request and follow it. Plus what a 2027 agency site needs that a template does not give you.',
    dek: 'Usually the site looks fine and the request goes nowhere. Submit your own quote form and time how long it takes a producer to see it.',
    format: 'Guide',
    industry: 'insurance',
    topics: ['Websites', 'Lead generation'],
    author: 'justin-mayer',
    status: 'scheduled',
    publishAt: '2026-12-28T06:00:00-06:00',
    minutes: 7,
    primaryQuery: 'insurance agency website not generating leads',
    cta: 'agency',
    related: ['seo-ai-search-insurance-agencies', 'crm-vs-ams-insurance-agency', 'insurance-agency-technology-assessment'],
  },
  {
    id: 'M-01',
    slug: 'build-vs-buy-software',
    title: 'Build vs. buy: should you build your own software now that AI makes it easy?',
    seoTitle: 'Build vs. Buy Software in the Age of AI Coding Tools | WRKSTREAM',
    description: 'AI coding tools make the first version of custom software fast and fun. Here is how to decide whether you can afford to own what comes after.',
    dek: 'Buy it if it exists and your revenue depends on it. Build when the tool sits beside your core business and you can afford for it to be down for a week.',
    format: 'Perspective',
    industry: 'all',
    topics: ['Software selection', 'AI'],
    author: 'justin-mayer',
    status: 'scheduled',
    publishAt: '2026-12-30T06:00:00-06:00',
    minutes: 7,
    primaryQuery: 'build vs buy software',
    cta: 'digital',
    related: ['outside-ai-advisor-mid-market', 'insurance-agency-technology-assessment', 'best-crm-independent-insurance-agencies'],
  },
  {
    id: 'M-02',
    slug: 'outside-ai-advisor-mid-market',
    title: 'Why a mid-sized company should bring in an outside advisor for AI projects',
    seoTitle: 'Outside AI Advisor for Mid-Market Companies: When It Helps | WRKSTREAM',
    description: 'Companies between $50 million and $500 million in revenue have smart people in-house. AI projects still stall on politics, budgets and build-it-ourselves instincts.',
    dek: 'You have capable people already. An outside advisor earns the fee by having no department to protect and by asking how each project grows the business.',
    format: 'Perspective',
    industry: 'all',
    topics: ['AI', 'Advisory'],
    author: 'justin-mayer',
    status: 'scheduled',
    publishAt: '2027-01-01T06:00:00-06:00',
    minutes: 7,
    primaryQuery: 'AI advisor for mid-market companies',
    cta: 'advisory',
    related: ['build-vs-buy-software', 'insurance-agency-technology-assessment'],
  },
];

/** True in local development and on Vercel preview deployments. */
export const IS_PREVIEW = process.env.NODE_ENV !== 'production' || process.env.NEXT_PUBLIC_VERCEL_ENV === 'preview';

export const isLive = (a: ArticleMeta, now = Date.now()) => a.status === 'scheduled' && Date.parse(a.publishAt) <= now;

/** Live on the public site, or any article when previewing. */
export const isVisible = (a: ArticleMeta) => IS_PREVIEW || isLive(a);

const newestFirst = (a: ArticleMeta, b: ArticleMeta) => Date.parse(b.publishAt) - Date.parse(a.publishAt);

/** Articles a visitor may see right now, newest first. */
export const visibleArticles = () => ARTICLES.filter(isVisible).sort(newestFirst);

/** Only what is truly published. Use for the sitemap and anything crawlers read. */
export const liveArticles = () => ARTICLES.filter((a) => isLive(a)).sort(newestFirst);

export const getArticle = (slug: string) => ARTICLES.find((a) => a.slug === slug);

export const articlePath = (a: ArticleMeta) => `/insights/${a.slug}`;

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'America/Chicago' });

/** Badge text for an article that visitors cannot see yet, or null once live. */
export const previewBadge = (a: ArticleMeta) => (isLive(a) ? null : a.status === 'draft' ? 'Draft' : `Scheduled ${formatDate(a.publishAt)}`);

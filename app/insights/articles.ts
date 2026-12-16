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
  /** The offer shown in this article's call-to-action boxes. Name the outcome the reader gets. */
  ctaTitle: string;
  ctaBody: string;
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
    ctaTitle: 'Find out what your agency pays for and doesn’t use',
    ctaBody: 'In three weeks we inventory every system, follow your leads and renewals through them and hand you a ranked list of what to fix first. The fee is fixed and agreed before we start.',
    related: ['crm-vs-ams-insurance-agency', 'hawksoft-vs-ezlynx-vs-applied-epic', 'build-vs-buy-software'],
  },
  {
    id: '03',
    slug: 'crm-vs-ams-insurance-agency',
    title: 'Does your insurance agency need a CRM if it already has an AMS?',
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
    ctaTitle: 'See every prospect and renewal in one place, free',
    ctaBody: 'HarborIQ’s CRM costs nothing for the whole agency. Import a CSV from your AMS and run your pipeline beside it. No card required.',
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
    ctaTitle: 'Try the free one before you pay for any of them',
    ctaBody: 'Import your prospects and expiration dates into HarborIQ and run your pipeline there for a month. If you outgrow it, you can export everything.',
    related: ['crm-vs-ams-insurance-agency', 'hawksoft-vs-ezlynx-vs-applied-epic', 'build-vs-buy-software'],
    disclosure: HARBORIQ_DISCLOSURE,
  },
  {
    id: '01',
    slug: 'hawksoft-vs-ezlynx-vs-applied-epic',
    title: 'HawkSoft vs. EZLynx vs. Applied Epic: which AMS fits your insurance agency?',
    seoTitle: 'HawkSoft vs. EZLynx vs. Applied Epic for Insurance Agencies | WRKSTREAM',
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
    ctaTitle: 'Have us run the demos, then the move',
    ctaBody: 'Send us your shortlist and the workflows slowing your team down. We’ll organize the demos, compare the full costs and give you a written recommendation. Then we’ll move your data and get your team working in the new system while you run the agency.',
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
    ctaTitle: 'Get found for what you sell, without learning SEO',
    ctaBody: 'Search and AI-search setup is part of our agency growth program: the pages, the structure, the listings and the analytics to see what’s working.',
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
    ctaTitle: 'Find out where your website leads are going',
    ctaBody: 'We’ll follow a test request through your site and systems, show you where it stalls and tell you what we’d fix first.',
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
    ctaTitle: 'Have a prototype? We’ll build the version that lasts',
    ctaBody: 'Send us what you made with an AI coding tool. We rebuild it with proper logins, backups and integrations, and you stay in charge of how it looks and what it does.',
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
    ctaTitle: 'Is an AI decision stuck between departments?',
    ctaBody: 'We run working sessions that get leadership, IT and finance to one plan, with an owner and a next step for each project.',
    related: ['build-vs-buy-software', 'insurance-agency-technology-assessment'],
  },  {
    id: '58',
    slug: 'ams-migration-timeline-data',
    title: 'How long does an insurance AMS migration take, and what data can get lost?',
    seoTitle: 'Insurance AMS Migration: How Long It Takes, What Data Gets Lost | WRKSTREAM',
    description: 'Published timelines for switching an agency management system run from a few weeks to a year. What converts, what to check and when to hand the move to someone else.',
    dek: 'Estimates run from a few weeks to a year. The data move is the short part. Notes, attachments and history are what to check before you cancel the old system.',
    format: 'Guide',
    industry: 'insurance',
    topics: ['AMS', 'Migration'],
    author: 'justin-mayer',
    status: 'scheduled',
    publishAt: '2027-01-04T06:00:00-06:00',
    minutes: 8,
    primaryQuery: 'insurance agency management system migration',
    cta: 'agency',
    ctaTitle: 'Hand us the migration and keep selling',
    ctaBody: 'Tell us which system you’re leaving and which you’re going to. We’ll inventory the data, run the trial load, reconcile it and manage the cutover while you run the agency.',
    related: ['hawksoft-vs-ezlynx-vs-applied-epic', 'modernize-agency-technology-without-replacing', 'insurance-agency-technology-stack'],
  },
  {
    id: 'M-03',
    slug: 'insurance-agency-website-2027',
    title: 'What an insurance agency website needs in 2027',
    seoTitle: 'Insurance Agency Website in 2027: What It Needs | WRKSTREAM',
    description: 'Five things an independent agency website needs in 2027: real video, speed on a phone, connected forms, lead tracking and pages an AI assistant can quote.',
    dek: 'Real people on video, pages that load fast on a phone, forms that feed your CRM, analytics that count leads and content an AI assistant can read.',
    format: 'Guide',
    industry: 'insurance',
    topics: ['Websites', 'Video'],
    author: 'justin-mayer',
    status: 'scheduled',
    publishAt: '2027-01-06T06:00:00-06:00',
    minutes: 8,
    primaryQuery: 'insurance agency website 2027',
    cta: 'agency',
    ctaTitle: 'Get a website that brings in quote requests',
    ctaBody: 'We build agency websites with video, connected forms and lead tracking set up from day one. Book a call and we’ll look at your current site together.',
    related: ['insurance-agency-website-leads', 'seo-ai-search-insurance-agencies', 'business-video-types'],
  },
  {
    id: '24',
    slug: 'ai-insurance-agency-daily-work',
    title: 'How insurance agencies can use AI in daily work',
    seoTitle: 'How Insurance Agencies Can Use AI: 10 Tasks and the Checks | WRKSTREAM',
    description: 'Ten everyday agency tasks where AI saves time, the check a licensed person still makes on each, and three rules to set before staff start.',
    dek: 'Use AI for drafts, summaries and lookups, and keep a licensed person responsible for anything that describes coverage or goes to a client.',
    format: 'Guide',
    industry: 'insurance',
    topics: ['AI'],
    author: 'justin-mayer',
    status: 'scheduled',
    publishAt: '2027-01-08T06:00:00-06:00',
    minutes: 9,
    primaryQuery: 'how can insurance agencies use AI',
    cta: 'agency',
    ctaTitle: 'Pick your first three AI tasks with us',
    ctaBody: 'We’ll look at how your team works, pick the tasks where AI saves the most time, set up the tools on a business plan and write the one-page policy with you.',
    related: ['insurance-agency-technology-assessment', 'carrier-appetite-tracking', 'outside-ai-advisor-mid-market'],
    disclosure: HARBORIQ_DISCLOSURE,
  },
  {
    id: 'M-04',
    slug: 'business-video-types',
    title: 'Which kind of video should your business make first?',
    seoTitle: 'Types of Business Video: Which to Make First | WRKSTREAM',
    description: 'Six kinds of business video compared by effort and payoff, from a one-minute selfie video to a hired crew, and how to pick your first.',
    dek: 'Start with you, your phone and one question a customer asked this week. Then add testimonials, screen recordings and longer pieces as you get comfortable.',
    format: 'Guide',
    industry: 'all',
    topics: ['Video', 'Marketing'],
    author: 'justin-mayer',
    status: 'scheduled',
    publishAt: '2027-01-11T06:00:00-06:00',
    minutes: 7,
    primaryQuery: 'types of video content for business',
    cta: 'digital',
    ctaTitle: 'Want a partner for the video you keep putting off?',
    ctaBody: 'Send us a few videos you like and the page it needs to live on. We’ll plan it, shoot or edit it with you, and connect it to your website and follow-up.',
    related: ['video-equipment-small-business', 'insurance-agency-website-2027', 'build-vs-buy-software'],
  },
  {
    id: 'M-05',
    slug: 'video-equipment-small-business',
    title: 'What you need to shoot good video for your business',
    seoTitle: 'Video Equipment for a Small Business: What You Need | WRKSTREAM',
    description: 'The camera, microphone, tripod and software a small business needs to make good video, at three levels, with a checklist to run before recording.',
    dek: 'Your phone, a tripod and one good microphone cover most of it. Spend on sound first.',
    format: 'Guide',
    industry: 'all',
    topics: ['Video'],
    author: 'justin-mayer',
    status: 'scheduled',
    publishAt: '2027-01-13T06:00:00-06:00',
    minutes: 6,
    primaryQuery: 'what equipment do I need to make business videos',
    cta: 'digital',
    ctaTitle: 'Have the footage and no time to edit?',
    ctaBody: 'Send us what you shot and two or three videos you like the look of. We’ll edit it, caption it and put it on the right page of your website.',
    related: ['business-video-types', 'insurance-agency-website-2027'],
  },
  {
    id: '18',
    slug: 'carrier-appetite-tracking',
    title: 'How do you keep up with changing insurance carrier appetites?',
    seoTitle: 'How to Keep Up With Insurance Carrier Appetite Changes | WRKSTREAM',
    description: 'Where insurance carrier appetite information comes from, the tools that search it, a matrix you can build in a spreadsheet and a routine that keeps it current.',
    dek: 'Keep one shared record with a source and a date beside every entry, and give each carrier a named owner who updates it when a bulletin arrives.',
    format: 'Guide',
    industry: 'insurance',
    topics: ['Carriers', 'Operations'],
    author: 'justin-mayer',
    status: 'scheduled',
    publishAt: '2027-01-15T06:00:00-06:00',
    minutes: 8,
    primaryQuery: 'insurance carrier appetite',
    cta: 'harboriq',
    ctaTitle: 'Stop asking around the office who writes what',
    ctaBody: 'Load your carriers’ underwriting guides and bulletins into HarborIQ Intelligence, ask about a risk in plain language and get an answer with the document, page and date cited.',
    related: ['best-crm-independent-insurance-agencies', 'ai-insurance-agency-daily-work', 'insurance-agency-technology-stack'],
    disclosure: HARBORIQ_DISCLOSURE,
  },
  {
    id: '10',
    slug: 'modernize-agency-technology-without-replacing',
    title: 'How to modernize your insurance agency’s technology without replacing everything',
    seoTitle: 'Modernize Insurance Agency Technology Without Replacing Everything | WRKSTREAM',
    description: 'A keep, connect or replace test for every system an insurance agency pays for, and the order to make changes in.',
    dek: 'Sort every system into keep, connect or replace, and replace the fewest you can. Most of the gain comes from connecting what you already own.',
    format: 'Guide',
    industry: 'insurance',
    topics: ['Technology planning'],
    author: 'justin-mayer',
    status: 'scheduled',
    publishAt: '2027-01-18T06:00:00-06:00',
    minutes: 7,
    primaryQuery: 'modernize insurance agency technology',
    cta: 'assessment',
    ctaTitle: 'Want the keep, connect or replace list done for you?',
    ctaBody: 'We sort every system you pay for with your team and hand you a ranked plan in three weeks: what to cancel, what to connect and what to replace, in that order. The fee is fixed and agreed up front.',
    related: ['insurance-agency-technology-assessment', 'ams-migration-timeline-data', 'insurance-agency-technology-stack'],
  },
  {
    id: '05',
    slug: 'insurance-agency-technology-stack',
    title: 'What technology does an independent insurance agency actually need?',
    seoTitle: 'Insurance Agency Technology Stack: What You Need by Size | WRKSTREAM',
    description: 'A minimum technology stack for independent insurance agencies of two, eight and nine or more people, with survey data on what agencies run today.',
    dek: 'A solo agency needs about six things. A CRM, reporting and automation earn their place as you add people. Buy for the size you are.',
    format: 'Guide',
    industry: 'insurance',
    topics: ['Technology planning'],
    author: 'justin-mayer',
    status: 'scheduled',
    publishAt: '2027-01-20T06:00:00-06:00',
    minutes: 8,
    primaryQuery: 'insurance agency technology stack',
    cta: 'assessment',
    ctaTitle: 'Not sure what you’re missing, or paying for twice?',
    ctaBody: 'In three weeks we map your software against how your team works and give you a ranked list of gaps, overlaps and fixes. The fee is fixed and agreed before we start.',
    related: ['insurance-agency-technology-assessment', 'modernize-agency-technology-without-replacing', 'crm-vs-ams-insurance-agency'],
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

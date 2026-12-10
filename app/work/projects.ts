// Portfolio data. Add a project here and it appears on /work, on the home
// page rail, in the sitemap, and (for kind: 'case') gets a page from the
// shared case-study template at /work/[slug].
//
// Rules for this file:
// - Every claim must be true and approved. No invented metrics, results,
//   testimonials, deliverables or relationships.
// - Optional fields can be left out; the template hides empty sections.
// - `results` and `testimonial` stay empty until verified and approved.

import type { MomentId, OfferingId } from '../solutions/digital';

export type Media = { src: string; alt: string; width: number; height: number; caption?: string };

export type Motion = {
  title: string;
  /** The live motion asset (mp4). */
  video: string;
  poster: string;
  /** What we did, in a sentence or two. */
  approach: string;
  /** Original client photograph. The before/after pair only shows once this is set. */
  original?: Media;
  /** Where it lives in the finished experience. */
  usedOn?: string;
};

export type Video = { src: string | null; poster: string | null; captions: string | null; transcript?: string; length: string };

export type CaseProject = {
  kind: 'case';
  slug: string;
  name: string;
  /** Short label used on cards, e.g. "Professional services". */
  industry: string;
  category: string;
  moment: MomentId;
  offering: OfferingId;
  headline: string;
  /** Trailing words of the headline set in the blue accent style. Must end the headline. */
  headlineAccent?: string;
  summary: string;
  challenge: string[];
  opportunity: string;
  approach: string[];
  transformation: string;
  /** What the business or its audience can do now (observable, not metrics). */
  nowCan: string[];
  capabilities: string[];
  /** Describes WRKSTREAM's actual role. */
  role: string;
  hero: Media;
  mobile?: Media;
  gallery: Media[];
  motion?: Motion[];
  video?: Video;
  liveUrl: string;
  results?: string[];
  testimonial?: { quote: string; name: string; title: string };
  disclosure?: string;
  seo: { title: string; description: string; og: string };
  /** Year shown on the card. */
  year: string;
};

/** Earlier work that already has its own hand-built page. */
export type LegacyProject = {
  kind: 'legacy';
  slug: string;
  name: string;
  industry: string;
  category: string;
  summary: string;
  image: Media;
  href: string;
};

export type Project = CaseProject | LegacyProject;

const NO_VIDEO: Video = { src: null, poster: null, captions: null, length: 'About 2 minutes' };

export const PROJECTS: Project[] = [
  {
    kind: 'case',
    slug: 'goose-hill',
    name: 'The Paddle House at Goose Hill',
    industry: 'Hospitality',
    category: 'Digital Transformation',
    moment: 'reimagining',
    offering: 'transformation',
    year: '2026',
    headline: 'From vacation rental to destination brand.',
    headlineAccent: 'to destination brand.',
    summary: 'A heritage farmhouse in Washington, Connecticut, repositioned around hospitality, sport and community, with a direct, inquiry-led way to book.',
    challenge: [
      'The owners of a distinctive heritage property wanted to move beyond a transactional vacation rental model.',
      'They wanted to attract guests who appreciate the house, its history, platform tennis and the chance to gather around shared experiences, with room to grow into events, clinics, camps and partnerships.',
    ],
    opportunity: 'Stop presenting the property as a listing and start presenting it as a place: an eighteenth-century farmhouse with a paddle court out back and hosts who care who stays.',
    approach: [
      'Reimagine how the property is positioned, experienced and discovered.',
      'Bring storytelling, digital experience design, creative production and a better inquiry journey together, so the website supports where the business is going, not just where it has been.',
    ],
    transformation: 'A destination brand centered on heritage, hospitality, sport and community rather than simply booking accommodation.',
    nowCan: [
      'Guests get to know the house, the court and the hosts before they ever ask about dates.',
      'Booking starts with a personal inquiry rather than an instant-book button, so the owners choose the right groups for the house.',
      'The experience, the accommodations, the story and the paddle camp each have their own home.',
    ],
    capabilities: ['Business repositioning', 'Brand storytelling', 'Website design + development', 'Creative direction', 'AI-enhanced photography + video', 'Customer inquiry experience'],
    role: 'Positioning, storytelling, creative direction, website design and development, and motion assets created from the owners’ own photography.',
    hero: { src: '/work/goose-hill/home.jpg', alt: 'The Paddle House at Goose Hill home page: “Old house. New memories.” over the farmhouse and barn', width: 1600, height: 1000 },
    mobile: { src: '/work/goose-hill/mobile.jpg', alt: 'The Paddle House at Goose Hill home page on a phone', width: 780, height: 1688 },
    gallery: [
      { src: '/work/goose-hill/rooms.jpg', alt: 'Accommodations: “Rooms for rallying, rooms for recovering,” with photo cards for the barn and the loft', width: 1600, height: 1000, caption: 'Accommodations: every room has a role' },
      { src: '/work/goose-hill/court.jpg', alt: 'Home page section: “A court that takes the weather personally,” over a night photo of the lit platform tennis court', width: 1600, height: 1000, caption: 'The court, front and center' },
      { src: '/work/goose-hill/bracket.jpg', alt: 'The Experience page: “Your bracket, your rules,” with house details and an invitation to ask about a trophy', width: 1600, height: 1000, caption: 'Experiences, not amenities' },
      { src: '/work/goose-hill/book.jpg', alt: 'The Book page: a short inquiry form beside “A family place, shared on purpose” and rates upon request', width: 1600, height: 1000, caption: 'Inquiry-led booking' },
      { src: '/work/goose-hill/grounds.jpg', alt: 'Accommodations: “The grounds, one frame at a time,” a scrolling walk around the property', width: 1600, height: 1000, caption: 'The grounds, one frame at a time' },
    ],
    motion: [
      {
        title: 'The estate, in motion',
        video: '/work/goose-hill/drone-estate.mp4',
        poster: '/work/goose-hill/drone-estate-poster.jpg',
        approach: 'A still of the farmhouse and barn became a slow, cinematic move across the property, used as the opening moment of the home page.',
        usedOn: 'Home page hero',
      },
      {
        title: 'Summer by the pool',
        video: '/work/goose-hill/pool-ripples.mp4',
        poster: '/work/goose-hill/pool-ripples-poster.jpg',
        approach: 'Gentle movement on the water brings a sense of a warm afternoon without changing what the pool looks like.',
        usedOn: 'Home page',
      },
    ],
    video: NO_VIDEO,
    liveUrl: 'https://playatgoosehill.com/',
    seo: {
      title: 'The Paddle House at Goose Hill: Hospitality Website + Brand Case Study | WRKSTREAM',
      description: 'How WRKSTREAM helped a heritage Connecticut farmhouse with a paddle court evolve from vacation rental to destination brand: positioning, storytelling, website design and cinematic motion assets.',
      og: '/work/goose-hill/og.jpg',
    },
  },
  {
    kind: 'case',
    slug: 'temple-22',
    name: 'TEMPLE 22',
    industry: 'Professional services',
    category: 'Digital Launch',
    moment: 'starting',
    offering: 'launch',
    year: '2026',
    headline: 'Turning expertise into a distinctive digital presence.',
    headlineAccent: 'a distinctive digital presence.',
    summary: 'A new advisory practice launched with clear positioning, focused messaging and a website built to earn a first conversation.',
    challenge: [
      'An experienced independent consultant was establishing a business without an existing digital presence.',
      'The opportunity was to communicate professional credibility, explain the value of the advisory offer and give prospective clients a clear way to discover and engage with the business.',
    ],
    opportunity: 'Lead with the operating experience that sets the practice apart, then make the offer easy to understand: one kind of judgment, applied four ways.',
    approach: [
      'Bring business positioning, messaging, creative direction and website development together to establish a cohesive professional presence.',
      'A restrained, editorial design lets the substance carry the page, with a single consistent path to start a conversation.',
    ],
    transformation: 'A digital experience designed to communicate expertise, establish credibility and give prospective clients a clear path to engage.',
    nowCan: [
      'Prospective clients see in seconds what the practice does and who it’s for.',
      'Four ways to work together are each explained by the problem, the approach and the outcome.',
      'Every page leads to the same next step: book a conversation.',
    ],
    capabilities: ['Business positioning', 'Professional messaging', 'Creative direction', 'Website design + development'],
    role: 'Positioning, messaging, creative direction, and website design and development.',
    hero: { src: '/work/temple-22/home.jpg', alt: 'TEMPLE 22 home page: “We ran the rooms you’re trying to win.”', width: 1600, height: 1000 },
    mobile: { src: '/work/temple-22/mobile.jpg', alt: 'TEMPLE 22 home page on a phone', width: 780, height: 1688 },
    gallery: [
      { src: '/work/temple-22/what-we-do.jpg', alt: 'The What We Do page: “One kind of judgment, applied four ways.”', width: 1600, height: 1000, caption: 'What We Do' },
      { src: '/work/temple-22/services.jpg', alt: 'Four ways to work with TEMPLE 22, listed on the home page', width: 1600, height: 1000, caption: 'Four ways to work together' },
    ],
    video: NO_VIDEO,
    liveUrl: 'https://www.temple22.com/',
    seo: {
      title: 'TEMPLE 22: Professional Services Website Case Study | WRKSTREAM',
      description: 'How WRKSTREAM launched a new advisory practice with business positioning, professional messaging, creative direction and a distinctive website.',
      og: '/work/temple-22/og.jpg',
    },
  },
  {
    kind: 'case',
    slug: 'universe-companion',
    name: 'Universe Companion',
    industry: 'Entertainment',
    category: 'Interactive Digital Experience',
    moment: 'innovating',
    offering: 'transformation',
    year: '2026',
    headline: 'Making complex stories easier to explore.',
    headlineAccent: 'easier to explore.',
    summary: 'An independent, spoiler-safe companion that helps fans explore a sprawling film and series universe at their own pace.',
    challenge: [
      'Large fictional universes are made of interconnected stories, characters, events and histories.',
      'Fans piece it together from wikis, articles and videos. That takes time, gets overwhelming, and is especially hard for newcomers who want to avoid spoilers.',
    ],
    opportunity: 'Turn scattered information into one calm, interactive way to learn: answer a quick question in seconds, or follow a thread as far as curiosity goes, without seeing anything you haven’t watched.',
    approach: [
      'Explore how complex information could become an intuitive learning and discovery experience.',
      'Bring product thinking, information architecture, visual storytelling and interactive design together, with spoiler safety built into every view.',
    ],
    transformation: 'A digital companion that helps audiences explore connected stories at their own pace, making discovery more engaging, accessible and enjoyable.',
    nowCan: [
      'Get one useful, spoiler-safe detail in under 30 seconds.',
      'Follow a person, object, place or idea as a connected thread.',
      'Mark what they’ve watched so the experience only reveals what they’ve seen, with no account required.',
    ],
    capabilities: ['Product strategy', 'Interactive experience design', 'Information architecture', 'User experience design', 'Complex content organization', 'Visual storytelling'],
    role: 'WRKSTREAM contributed to the product and interactive experience design. Universe Companion is independently owned.',
    hero: { src: '/work/universe-companion/explore.jpg', alt: 'Universe Companion Explore page: “Pick one thread. See where it leads,” with people, objects, ideas and teams to follow', width: 1600, height: 1000 },
    mobile: { src: '/work/universe-companion/mobile.jpg', alt: 'Universe Companion Explore page on a phone', width: 780, height: 1688 },
    gallery: [
      { src: '/work/universe-companion/map.jpg', alt: 'The woven map: each line is a person, object or idea, drawn through every title it appears in and arching over the ones it skips', width: 1600, height: 956, caption: 'The woven map: how every thread connects' },
      { src: '/work/universe-companion/how-it-works.jpg', alt: 'How it works: quick find, explore and my universe, with spoiler control and no account required', width: 1600, height: 1000, caption: 'Three speeds, one experience' },
      { src: '/work/universe-companion/universe.jpg', alt: 'My Universe: continue your last thread, one quick discovery, or a surprise, shaped by what you have watched', width: 1600, height: 1000, caption: 'A personal home base' },
      { src: '/work/universe-companion/thread.jpg', alt: 'Following a connection: a character’s story opened as a map of moments, only from titles marked watched', width: 1600, height: 1000, caption: 'Follow a thread as a map' },
      { src: '/work/universe-companion/timeline.jpg', alt: 'The same thread shown as a timeline in story order', width: 1600, height: 1000, caption: '…or as a timeline' },
    ],
    video: NO_VIDEO,
    liveUrl: 'https://universecompanion.com/',
    disclosure: 'Universe Companion is an independently owned, unofficial fan project. It is not affiliated with or endorsed by Marvel or Disney, and WRKSTREAM does not own the platform or any of the intellectual property it discusses. All trademarks belong to their respective owners.',
    seo: {
      title: 'Universe Companion: Interactive Experience Design Case Study | WRKSTREAM',
      description: 'How WRKSTREAM contributed to the design of Universe Companion, an independent, spoiler-safe interactive guide that makes complex fictional universes easier to explore.',
      og: '/work/universe-companion/og.jpg',
    },
  },
  {
    kind: 'legacy',
    slug: 'enterprise-ai-advisory',
    name: 'Enterprise AI Advisory',
    industry: 'Enterprise',
    category: 'Advisory',
    summary: 'A multi-year AI program reframed as a focused MVP that could prove value in weeks.',
    image: { src: '/work/ai-working-session.jpg', alt: 'A collaborative AI strategy working session', width: 1672, height: 941 },
    href: '/work/enterprise-ai-advisory',
  },
  {
    kind: 'legacy',
    slug: 'sertler-associates',
    name: 'Sertler & Associates',
    industry: 'Insurance',
    category: 'Website + systems',
    summary: 'A dated agency website turned into a multilingual, connected digital front door.',
    image: { src: '/work/sertler-website.jpg', alt: 'Sertler & Associates website displayed on a laptop', width: 2752, height: 1536 },
    href: '/work/sertler-associates',
  },
  {
    kind: 'legacy',
    slug: 'harboriq',
    name: 'HarborIQ',
    industry: 'Insurance',
    category: 'Venture · SaaS + AI',
    summary: 'An AI-native operating platform for independent insurance agencies.',
    image: { src: '/work/harboriq-dashboard.jpg', alt: 'HarborIQ agency command center interface', width: 1920, height: 1080 },
    href: '/work/harboriq',
  },
  {
    kind: 'legacy',
    slug: 'sketch-to-ip',
    name: 'From Sketch to IP',
    industry: 'Hardware',
    category: 'Industrial design + IP',
    summary: 'Ideas moved through prototypes, patents, manufacturing and market.',
    image: { src: '/work/inmovement/dt20-standing-desk.webp', alt: 'InMovement desktop sit-to-stand workstation', width: 600, height: 600 },
    href: '/work/sketch-to-ip',
  },
  {
    kind: 'legacy',
    slug: 'life-fitness',
    name: 'Life Fitness Portfolio',
    industry: 'Fitness',
    category: 'Product leadership',
    summary: 'Connected cardio and workplace wellness portfolios across a $420M global business.',
    image: { src: '/work/life-fitness-treadmill-poster.jpg', alt: 'Life Fitness treadmill in motion', width: 1280, height: 720 },
    href: '/work/life-fitness',
  },
];

export const CASES = PROJECTS.filter((p): p is CaseProject => p.kind === 'case');

/** Headline split into plain text and its accent phrase, for rendering. */
export const splitHeadline = (p: CaseProject): [string, string | null] =>
  p.headlineAccent && p.headline.endsWith(p.headlineAccent)
    ? [p.headline.slice(0, -p.headlineAccent.length), p.headlineAccent]
    : [p.headline, null];
export const getCase = (slug: string) => CASES.find((p) => p.slug === slug);

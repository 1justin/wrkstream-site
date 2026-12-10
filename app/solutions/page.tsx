import Link from 'next/link';
import type { ReactNode } from 'react';
import { BOOKING_URL, SITE_URL } from './config';
import { BookLink, JsonLd, Label, SolutionsNav, breadcrumbs, pageMeta } from './components/chrome';
import s from './solutions.module.css';

const DESCRIPTION =
  'Cross-industry business solutions (business and technology assessments, strategy and innovation workshops) and industry solutions for insurance, senior living, environmental and waste, and fitness and wellness.';

export const metadata = pageMeta('/solutions', 'Solutions — WRKSTREAM', DESCRIPTION);

type Card = {
  kicker: string;
  title: string;
  body: string;
  points?: string[];
  /** An internal page, or 'book' for an intro call where no page exists yet. */
  href: string;
  action: string;
};

const BUSINESS: Card[] = [
  {
    kicker: 'Owners + leadership teams',
    title: 'Business & technology assessment',
    body: 'A fixed-fee, three-week review of your business, technology and AI opportunities, ending in a prioritized roadmap.',
    href: '/solutions/business-assessment',
    action: 'Explore the assessment',
  },
  {
    kicker: 'Leadership teams',
    title: 'Strategy & innovation workshops',
    body: 'Facilitated half-day and full-day workshops that turn complex decisions on AI, product and transformation into clear next steps.',
    href: '/solutions/strategy-innovation-workshops',
    action: 'Explore the workshops',
  },
];

const INDUSTRY: (Card & { id: string })[] = [
  {
    id: 'insurance',
    kicker: 'Insurance',
    title: 'Independent agency growth',
    body: 'Find more of the right business, grow existing accounts and modernize how the agency runs, without learning a new system.',
    points: ['Curated prospects', 'Cross-sell insight', 'Digital presence', 'AI enablement'],
    href: '/solutions/insurance',
    action: 'Explore agency growth',
  },
  {
    id: 'senior-living',
    kicker: 'Senior living',
    title: 'Project Move In',
    body: 'Intelligent, managed resident relocation for senior living communities and multi-community operators. A better move-in experience, at every community.',
    points: ['Personal move-in plans', 'Resident choice of providers', 'Portfolio-wide visibility', 'Managed for you'],
    href: '/solutions/senior-living',
    action: 'Explore Project Move In',
  },
  {
    id: 'environmental',
    kicker: 'Environmental + waste',
    title: 'Fractional technology office',
    body: 'Senior technology leadership without the full-time hire. We set direction, choose the right vendors and see the work through.',
    points: ['Technology strategy', 'Vendor evaluation', 'Modernization + execution', 'Regulatory intelligence', 'Knowledge management', 'AI + automation'],
    href: '/solutions/environmental-waste',
    action: 'Explore the technology office',
  },
  {
    id: 'fitness',
    kicker: 'Fitness + wellness',
    title: 'Growth and retention',
    body: 'Help fitness and wellness businesses attract customers, keep them longer and simplify the technology behind it.',
    points: ['Customer acquisition', 'Retention', 'Technology modernization', 'Automation'],
    href: 'book',
    action: 'Talk to us',
  },
];

function HubCard({ c, cta }: { c: Card; cta: string }) {
  const external = c.href === 'book';
  const inner: ReactNode = (
    <>
      <span className={s.num}>{c.kicker}</span>
      <h3>{c.title}</h3>
      <p>{c.body}</p>
      {/* Always rendered, even empty, so every card has the same rows. */}
      <ul className={s.hubPoints}>{c.points?.map((p) => <li key={p}>{p}</li>)}</ul>
      <span className={s.hubAction}>
        {c.action} {external ? '↗' : '→'}
        {external && <span className={s.srOnly}> (opens TidyCal in a new tab)</span>}
      </span>
    </>
  );
  const cls = s.hubCard;
  if (external) {
    return (
      <a className={cls} href={BOOKING_URL} target="_blank" rel="noopener noreferrer" data-cta={cta}>
        {inner}
      </a>
    );
  }
  return <Link className={cls} href={c.href}>{inner}</Link>;
}

export default function SolutionsHub() {
  const jsonLd = [
    breadcrumbs([['Home', '/'], ['Solutions', '/solutions']]),
    {
      '@type': 'ItemList',
      name: 'WRKSTREAM solutions',
      itemListElement: [...BUSINESS, ...INDUSTRY]
        .filter((c) => c.href !== 'book')
        .map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.title, url: `${SITE_URL}${c.href}` })),
    },
  ];

  return (
    <main className={s.page}>
      <SolutionsNav cta="solutions-nav" back={['/', '← WRKSTREAM home']} />

      <header className={s.hero}>
        <Label>Solutions</Label>
        <div className={s.head} style={{ marginBottom: 0 }}>
          <h1>Focused programs for <em>specific problems.</em></h1>
          <div>
            <p className={s.positioning}>Industry-agnostic by design.<br /><em>Industry-informed by experience.</em></p>
            <p className={s.body}>How we solve problems works in any business. Where we’ve spent years inside an industry, we bring that knowledge too. Every engagement is led directly by an experienced operator and built around a business outcome, not a software purchase.</p>
            <BookLink cta="solutions-hero">Book an intro call</BookLink>
          </div>
        </div>
      </header>

      <section className={s.section}>
        <Label n="01">Cross-industry</Label>
        <div className={s.head}>
          <h2>Business <em>solutions.</em></h2>
          <p className={s.body}>For leadership teams in any industry deciding where to invest, what to change and how to move faster.</p>
        </div>
        <div className={s.hubGrid}>
          {BUSINESS.map((c) => <HubCard key={c.title} c={c} cta="solutions-business" />)}
        </div>
      </section>

      <section className={`${s.section} ${s.soft}`}>
        <Label n="02">Industry expertise</Label>
        <div className={s.head}>
          <h2>Industry <em>solutions.</em></h2>
          <p className={s.body}>Programs shaped by direct experience in each industry: its systems, its regulations and how its customers buy.</p>
        </div>
        <div className={s.hubGrid}>
          {INDUSTRY.map((c) => <HubCard key={c.id} c={c} cta={`solutions-${c.id}`} />)}
        </div>
        <p className={s.hubAside}>
          Carrier or MGA? <Link href="/solutions/insurance/partners">See how we help your appointed agencies grow →</Link>
        </p>
      </section>

      <JsonLd nodes={jsonLd} />
    </main>
  );
}

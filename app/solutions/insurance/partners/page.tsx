import Link from 'next/link';
import { BOOKING, SITE_URL } from '../../config';
import { BookLink, ClosingCta, JsonLd, Label, ORG_ID, SolutionsNav, breadcrumbs, pageMeta } from '../../components/chrome';
import CopyIntro from '../../components/CopyIntro';
import s from '../../solutions.module.css';

const PATH = '/solutions/insurance/partners';
const TITLE = 'Carrier Partners: Agency Growth Program — WRKSTREAM';
const DESCRIPTION =
  'For carrier territory and agency development teams: help appointed independent agencies find more appetite-aligned business, strengthen their digital presence and modernize operations.';

// Short link shown in the forwardable note. next.config.ts redirects it to
// /solutions/insurance with campaign tags, so the visit is still attributed
// to carrier partners. The "www." makes email apps turn it into a link.
const AGENCY_URL = 'www.wrkstream.com/agencies';

const INTRO_SUBJECT = 'A growth resource for your agency';
const INTRO_BODY = `Passing this along in case it’s useful.

WRKSTREAM offers a growth and technology program for independent agencies. It combines book-of-business intelligence, appetite-aligned prospecting, digital presence, and practical AI and technology support.

Learn more at ${AGENCY_URL}`;

export const metadata = pageMeta(PATH, TITLE, DESCRIPTION);

const BENEFITS = [
  { n: '01', title: 'Agency development', body: 'Give your agencies practical help with prospecting, digital presence, operations and AI adoption, without your team having to deliver it.' },
  { n: '02', title: 'Appetite alignment', body: 'Prospects are matched to the appetite guidance agencies share, so more of what reaches your underwriters is business you want to write.' },
  { n: '03', title: 'Distribution engagement', body: 'A useful, low-key resource to bring to agency conversations: something of value beyond rate and commission.' },
];

const STEPS = [
  ['You introduce', 'Share the program with agencies you think could be writing more.'],
  ['We assess fit', 'A short conversation with each agency about its book, carriers and goals.'],
  ['The agency decides', 'Agencies engage with us directly. They choose whether to buy and where to place business.'],
  ['We compare notes', 'With the agency’s permission, we share what’s working so the program improves.'],
];

const GUARDRAILS = [
  'No carrier endorsement is implied by an introduction.',
  'Agencies always control where they place business.',
  'No carrier funding or purchase commitment is needed to start.',
  'Agency data is never shared with a carrier without the agency’s consent.',
];

export default function CarrierPartnersPage() {
  const jsonLd = [
    {
      '@type': 'Service',
      '@id': `${SITE_URL}${PATH}#service`,
      name: 'Agency growth program for carrier partners',
      serviceType: 'Independent agency development program',
      description: DESCRIPTION,
      url: `${SITE_URL}${PATH}`,
      provider: { '@id': ORG_ID },
      areaServed: { '@type': 'Country', name: 'United States' },
      audience: { '@type': 'BusinessAudience', audienceType: 'Insurance carrier territory and agency development teams' },
    },
    breadcrumbs([['Home', '/'], ['Solutions', '/solutions'], ['Insurance agencies', '/solutions/insurance'], ['Carrier partners', PATH]]),
  ];

  return (
    <main className={s.page}>
      <SolutionsNav href={BOOKING.carrier} cta="carrier-nav" ctaLabel="Book a call" />

      <header className={s.hero}>
        <div className={s.meta}><span>Solutions / Carrier partners</span><span>For territory &amp; agency development teams</span></div>
        <div className={s.heroGrid}>
          <div>
            <h1>Help your agencies write more of the business <em>you want.</em></h1>
            <p className={s.lead}>Give your appointed agencies appetite-aligned prospecting, a stronger digital presence and practical technology support, with a light lift for your team.</p>
            <div className={s.ctaRow}>
              <BookLink href={BOOKING.carrier} cta="carrier-hero">Discuss a partnership</BookLink>
              <a className={s.btnGhost} href="#forward">Get the forwardable intro ↓</a>
            </div>
          </div>
          <aside className={s.brief} aria-label="How carrier appetite becomes agency opportunity">
            <div className={s.briefTop}><span>From appetite to opportunity</span><b>How it works</b></div>
            <ol className={s.flow}>
              <li>Carrier appetite guidance <span>Shared</span></li>
              <li>Agency strengths and book <span>Analyzed</span></li>
              <li>Local market intelligence <span>Researched</span></li>
              <li>Producer-ready opportunities <span>Prioritized</span></li>
            </ol>
          </aside>
        </div>
      </header>

      <section className={s.section}>
        <Label n="01">Why introduce WRKSTREAM</Label>
        <div className={s.head}>
          <h2>For agencies that have plateaued, and those <em>ready to grow.</em></h2>
          <p className={s.body}>Some agencies want to grow but lack the time, data or tools. Others have stalled and aren’t sure where to start. We give both a clear, prioritized plan, with more of the classes your appetite favors.</p>
        </div>
        <div className={s.cols3}>
          {BENEFITS.map((b) => (
            <article key={b.n}><span className={s.num}>{b.n}</span><h3>{b.title}</h3><p>{b.body}</p></article>
          ))}
        </div>
      </section>

      <section className={`${s.section} ${s.dark}`}>
        <Label n="02">What happens after an introduction</Label>
        <div className={s.head}>
          <h2>Simple for you.<br /><em>Useful</em> for them.</h2>
          <p className={s.body}>Introductions take a few minutes. Everything after that happens directly between WRKSTREAM and the agency.</p>
        </div>
        <div className={s.cols4}>
          {STEPS.map(([t, b], i) => (
            <article key={t}><span className={s.num}>0{i + 1}</span><h3>{t}</h3><p>{b}</p></article>
          ))}
        </div>
      </section>

      <section className={`${s.section} ${s.soft}`}>
        <Label n="03">Partnership models</Label>
        <div className={s.head}>
          <h2>Partner the way that fits <em>your territory.</em></h2>
          <p className={s.body}>Introduce one agency at a time, or bring a group along together. Every model works within your organization’s guidelines.</p>
        </div>
        <div className={s.paths}>
          <article className={`${s.path} ${s.pathNow}`}>
            <span className={s.pathStage}>Simplest</span>
            <h3>Referral</h3>
            <p>Introduce agencies you think could be writing more, and we take it from there. No cost to the carrier.</p>
          </article>
          <article className={s.path}>
            <span className={s.pathStage}>Co-op funded</span>
            <h3>Approved co-op</h3>
            <p>Agencies apply eligible marketing co-op funds toward the program, within your co-op guidelines.</p>
          </article>
          <article className={s.path}>
            <span className={s.pathStage}>Multiple agencies</span>
            <h3>Sponsored cohort</h3>
            <p>A group of agencies goes through the program together, with shared onboarding and a consistent approach.</p>
          </article>
        </div>
      </section>

      <section className={`${s.section} ${s.dark}`} id="forward">
        <Label n="04">Forwardable introduction</Label>
        <div className={s.introGrid}>
          <div>
            <h2>Something useful to <em>pass along.</em></h2>
            <p className={s.body}>Copy this short note into an email to any agency that could be writing more. The short link tells us the visit came through a carrier partner, without tracking anyone personally.</p>
            <div className={s.ctaRow}>
              <Link className={s.btnGhostDark} href="/solutions/insurance">Preview the agency page</Link>
            </div>
          </div>
          <div>
            <CopyIntro subject={INTRO_SUBJECT} body={INTRO_BODY} />
            <p className={s.fine}>Forwarding this note does not imply carrier endorsement. Agencies decide whether to engage and where they place their business.</p>
          </div>
        </div>
      </section>

      <section className={s.section}>
        <Label n="05">Our commitments</Label>
        <div className={s.head}>
          <h2>Clear lines, <em>from day one.</em></h2>
          <p className={s.body}>Carrier relationships depend on trust. These hold for every introduction and every agency we work with.</p>
        </div>
        <ul className={s.guardrails}>
          {GUARDRAILS.map((g, i) => <li key={g}><span>0{i + 1}</span>{g}</li>)}
        </ul>
      </section>

      <ClosingCta
        href={BOOKING.carrier}
        kicker="Start with a 30-minute conversation"
        title={<>Let’s find the right agencies <em>to introduce.</em></>}
        body="We’ll look at your territory, the agencies you want to grow and a practical first introduction. Allow 30 minutes. No purchase commitment required."
        cta="carrier-footer"
        ctaLabel="Discuss a partnership"
        emailSubject="Carrier partnership"
      />
      <JsonLd nodes={jsonLd} />
    </main>
  );
}

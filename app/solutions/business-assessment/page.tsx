import { ASSESSMENT, PRICING, SITE_URL, priceMode, usd } from '../config';
import { BookLink, ClosingCta, JsonLd, Label, ORG_ID, SolutionsNav, breadcrumbs, pageMeta } from '../components/chrome';
import ReportExplorer from '../components/ReportExplorer';
import s from '../solutions.module.css';

const PATH = '/solutions/business-assessment';
const TITLE = 'Business, Technology & AI Assessment — WRKSTREAM';
const DESCRIPTION =
  'A fixed-fee, three-week assessment of your business, technology and AI opportunities. Get a prioritized roadmap and a private, interactive report your team can use.';

export const metadata = pageMeta(PATH, TITLE, DESCRIPTION);

const DIMENSIONS = [
  { n: '01', title: 'Business strategy', body: 'Growth goals, near- and long-term priorities, constraints and competitive position.' },
  { n: '02', title: 'Technology & systems', body: 'What you use and pay for, how it connects, where it overlaps and what depends on it.' },
  { n: '03', title: 'Operations & automation', body: 'Manual work, handoffs and bottlenecks, and which of them are worth automating.' },
  { n: '04', title: 'AI readiness & adoption', body: 'Who uses AI today and how, which tools fit, and the use cases worth pursuing.' },
  { n: '05', title: 'Risk & governance', body: 'Data handling, access, AI policies, operational risk and human oversight.' },
  { n: '06', title: 'Investment & economics', body: 'Build versus buy, cost reduction, productivity and growth opportunities.' },
];

const WEEKS = [
  { when: 'Week 1', title: '01 Discover', body: 'A 60-minute leadership conversation, a short intake and agreed access to the systems and documents that matter.' },
  { when: 'Weeks 1–2', title: '02 Analyze', body: 'Independent research and technical review, with every opportunity ranked by impact, effort and risk.' },
  { when: 'Weeks 2–3', title: '03 Recommend', body: 'Findings, investment options and a practical roadmap, presented in a leadership review.' },
  { when: 'Week 3', title: '04 Refine', body: 'We answer questions, make one consolidated round of changes and finalize your deliverables.' },
];

const DELIVERABLES = [
  { title: 'Interactive web report', body: 'Findings, evidence, priorities and recommendations in one private report, shared only with the people you choose.' },
  { title: 'PDF and PowerPoint', body: 'A portable executive summary and presentation to circulate internally.' },
  { title: 'Optional audio briefing', body: 'A short, reviewed audio overview of the findings for leaders who would rather listen than read.' },
];

const SIGNS = [
  'You’re paying for software your team works around.',
  'Growth depends on a few people remembering everything.',
  'You know AI matters but not where to start.',
  'You’re about to make a big technology decision and want an independent view.',
];

const INCLUDED = [
  'One discovery meeting and one findings presentation',
  'A six-dimension assessment and prioritized roadmap',
  'Your private interactive report, plus the agreed exports',
  'One consolidated round of revisions',
];

export default function BusinessAssessmentPage() {
  const mode = priceMode(PRICING.assessment.publish);
  const showPrice = mode !== 'hidden';
  const range = `${usd(ASSESSMENT.min)}–${usd(ASSESSMENT.max)}`;

  const jsonLd = [
    {
      '@type': 'Service',
      '@id': `${SITE_URL}${PATH}#service`,
      name: 'Business, technology and AI assessment',
      serviceType: 'Business and technology assessment',
      description: DESCRIPTION,
      url: `${SITE_URL}${PATH}`,
      provider: { '@id': ORG_ID },
      areaServed: { '@type': 'Country', name: 'United States' },
      audience: { '@type': 'BusinessAudience', audienceType: 'Business owners and leadership teams' },
      ...(mode === 'published' && {
        offers: {
          '@type': 'Offer',
          priceSpecification: { '@type': 'PriceSpecification', minPrice: ASSESSMENT.min, maxPrice: ASSESSMENT.max, priceCurrency: 'USD' },
        },
      }),
    },
    breadcrumbs([['Home', '/'], ['Solutions', '/solutions'], ['Business assessment', PATH]]),
  ];

  const draft = mode === 'draft' && <span className={s.draftBadge}>Draft price · hidden in production</span>;

  return (
    <main className={s.page}>
      <SolutionsNav cta="assessment-nav" ctaLabel="Book a call" />

      <header className={s.hero}>
        <div className={s.meta}><span>Solutions / Business &amp; technology assessment</span><span>For owners and leadership teams</span></div>
        <div className={s.heroGrid}>
          <div>
            <h1>Know where to invest.<br /><em>Know what to change.</em></h1>
            <p className={s.lead}>An independent assessment of your business, technology and AI opportunities. You get a prioritized roadmap and a private, interactive report your team will actually use.</p>
            <dl className={s.heroFacts}>
              <div>
                <dt>Fixed-fee investment</dt>
                <dd>{showPrice ? range : 'Agreed upfront'}</dd>
                {draft}
              </div>
              <div><dt>Typical delivery</dt><dd>{ASSESSMENT.weeks} weeks</dd></div>
            </dl>
            <div className={s.ctaRow}>
              <BookLink cta="assessment-hero">Discuss an assessment</BookLink>
              <a className={s.btnGhost} href="#report">See a sample report ↓</a>
            </div>
            <p className={s.heroNote}>Defined scope · No ongoing commitment</p>
          </div>
          <aside className={s.brief} aria-label="Sample of a private assessment report">
            <div className={s.briefTop}><span>Your private report</span><b>Sample</b></div>
            <h3>From insight to action.</h3>
            <dl className={s.briefStats}>
              <div><dt>Opportunities</dt><dd>14</dd></div>
              <div><dt>Quick wins</dt><dd>5</dd></div>
            </dl>
            <dl className={s.briefRows}>
              <div><dt>Customer intake</dt><dd>Automate</dd></div>
              <div><dt>Duplicate systems</dt><dd>Consolidate</dd></div>
              <div><dt>Reporting</dt><dd>Improve</dd></div>
              <div><dt>AI adoption</dt><dd>Test</dd></div>
            </dl>
            <p className={s.briefFoot}>Fictional findings for demonstration</p>
          </aside>
        </div>
      </header>

      <section className={s.section}>
        <Label n="01">Six dimensions</Label>
        <div className={s.head}>
          <h2>See the business as <em>one connected system.</em></h2>
          <p className={s.body}>Problems rarely sit in one place. Slow growth can be a technology problem, and a technology problem can be a process problem. We look at all six together so the fixes add up.</p>
        </div>
        <div className={s.dims}>
          {DIMENSIONS.map((d) => (
            <article key={d.n}><span className={s.num}>{d.n}</span><h3>{d.title}</h3><p>{d.body}</p></article>
          ))}
        </div>
      </section>

      <section className={`${s.section} ${s.dark}`} id="process">
        <Label n="02">A defined three-week engagement</Label>
        <div className={s.head}>
          <h2>From discovery <em>to decision.</em></h2>
          <p className={s.body}>Led directly by an experienced operator, not handed to a junior team. Each step has a clear output, so you always know where things stand.</p>
        </div>
        <div className={s.cols4}>
          {WEEKS.map((w) => (
            <article key={w.title}><span className={s.num}>{w.when.toUpperCase()}</span><h3>{w.title}</h3><p>{w.body}</p></article>
          ))}
        </div>
      </section>

      <section className={s.section} id="report">
        <Label n="03">Explore the deliverable</Label>
        <div className={s.head}>
          <h2>One assessment.<br /><em>Several ways to use it.</em></h2>
          <p className={s.body}>Your findings live in a private web report with an executive view and an implementation view. Click through a fictional example.</p>
        </div>
        <ReportExplorer />
        <div className={s.cols3} style={{ marginTop: 56 }}>
          {DELIVERABLES.map((d) => (
            <article key={d.title}><h3>{d.title}</h3><p>{d.body}</p></article>
          ))}
        </div>
        <p className={s.fine} style={{ marginTop: 24 }}>Who can view the report, how long it stays online, export formats and the audio briefing are agreed before work begins.</p>
      </section>

      <section className={s.section}>
        <Label n="04">Is this for you?</Label>
        <div className={s.head}>
          <h2>Signs it’s <em>time.</em></h2>
          <p className={s.body}>If two or more of these sound familiar, it’s worth stepping back before your next investment.</p>
        </div>
        <ul className={s.guardrails}>
          {SIGNS.map((x, i) => <li key={x}><span>0{i + 1}</span>{x}</li>)}
        </ul>
      </section>

      <section className={`${s.section} ${s.soft}`} id="pricing">
        <Label n="05">Transparent pricing</Label>
        <div className={s.priceSplit}>
          <div>
            <h2>Defined outcomes.<br /><em>Fixed investment.</em></h2>
            <p className={s.body}>The fee depends on how many functions and stakeholders are involved and how complex your technology is. We agree on a fixed fee before work begins, so there are no surprises.</p>
            <p className={s.body}>The roadmap is yours to act on with your own team or with us. Implementation is optional and scoped separately.</p>
          </div>
          <div className={s.priceCard}>
            {showPrice ? <div className={s.price}>{range}</div> : <div className={s.priceScoped}>Fixed fee, agreed after a short discovery call</div>}
            {draft}
            <p className={s.cadence}>Typical engagement · {ASSESSMENT.weeks} weeks</p>
            <ul>
              {INCLUDED.map((x) => <li key={x}>{x}</li>)}
            </ul>
            <BookLink cta="assessment-pricing">Discuss an assessment</BookLink>
            <p className={s.fine}>Larger scopes are quoted separately. Not a formal security audit or compliance certification.</p>
          </div>
        </div>
      </section>

      <ClosingCta
        kicker="Start with a 15-minute discovery call"
        title={<>Find your highest-value <em>next move.</em></>}
        body="Tell us what’s working, what isn’t and what you’re weighing. We’ll tell you whether an assessment makes sense, how big it should be and what it would cost."
        cta="assessment-footer"
        ctaLabel="Discuss an assessment"
        emailSubject="Business assessment"
      />
      <JsonLd nodes={jsonLd} />
    </main>
  );
}

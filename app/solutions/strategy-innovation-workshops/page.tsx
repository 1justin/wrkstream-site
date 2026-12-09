import Link from 'next/link';
import { PRICING, SITE_URL, WORKSHOP_FORMATS, priceMode, usd } from '../config';
import { BookLink, ClosingCta, JsonLd, Label, ORG_ID, SolutionsNav, breadcrumbs, pageMeta } from '../components/chrome';
import s from '../solutions.module.css';

const PATH = '/solutions/strategy-innovation-workshops';
const TITLE = 'Strategy & Innovation Workshops: AI, Product & Transformation — WRKSTREAM';
const DESCRIPTION =
  'Facilitated half-day and full-day strategy and innovation workshops for leadership teams on AI strategy, product direction and business transformation.';

export const metadata = pageMeta(PATH, TITLE, DESCRIPTION);

const TOPICS = [
  { n: '01', title: 'AI strategy', body: 'Find the use cases worth pursuing, the risks to manage and the order to adopt them in.' },
  { n: '02', title: 'Product + growth', body: 'Align on customer opportunities, strategic bets and the roadmap that follows.' },
  { n: '03', title: 'Transformation', body: 'Evaluate technology choices, operating models and what’s blocking execution.' },
];

const INCLUDED = [
  'Pre-session interviews and preparation',
  'A workshop designed around your real business problem',
  'Structured, hands-on facilitation',
  'Documented decisions and a practical action plan',
];

export default function StrategyInnovationWorkshopsPage() {
  const mode = priceMode(PRICING.workshops.publish);
  const showPrices = mode !== 'hidden';

  const jsonLd = [
    {
      '@type': 'Service',
      '@id': `${SITE_URL}${PATH}#service`,
      name: 'Strategy and innovation workshops',
      serviceType: 'Facilitated executive workshop',
      description: DESCRIPTION,
      url: `${SITE_URL}${PATH}`,
      provider: { '@id': ORG_ID },
      areaServed: { '@type': 'Country', name: 'United States' },
      audience: { '@type': 'BusinessAudience', audienceType: 'Midmarket and enterprise leadership teams' },
      ...(mode === 'published' && {
        offers: WORKSHOP_FORMATS.map((f) => ({
          '@type': 'Offer',
          name: f.name,
          priceSpecification: { '@type': 'PriceSpecification', minPrice: f.from, priceCurrency: 'USD' },
        })),
      }),
    },
    breadcrumbs([['Home', '/'], ['Solutions', '/solutions'], ['Strategy & innovation workshops', PATH]]),
  ];

  return (
    <main className={s.page}>
      <SolutionsNav cta="workshops-nav" ctaLabel="Book a call" />

      <header className={s.hero}>
        <div className={s.meta}><span>Solutions / Strategy &amp; innovation workshops</span><span>For midmarket + enterprise leadership</span></div>
        <div className={s.heroGrid}>
          <div>
            <h1>Turn complex decisions into <em>clear next steps.</em></h1>
            <p className={s.lead}>Facilitated workshops for leadership teams facing decisions on AI, product direction and business transformation.</p>
            <div className={s.ctaRow}>
              <BookLink cta="workshops-hero">Plan your workshop</BookLink>
              <a className={s.btnGhost} href="#formats">Formats{showPrices ? ' + pricing' : ''} ↓</a>
            </div>
          </div>
          <aside className={s.brief} aria-label="Illustrative session agenda">
            <div className={s.briefTop}><span>Session agenda</span><b>Illustrative</b></div>
            <ol className={s.flow}>
              <li>Frame the decision <span>Align</span></li>
              <li>Explore the alternatives <span>Diverge</span></li>
              <li>Prioritize the opportunities <span>Converge</span></li>
              <li>Agree on action and owners <span>Commit</span></li>
            </ol>
          </aside>
        </div>
      </header>

      <section className={s.section}>
        <Label n="01">Where workshops help</Label>
        <div className={s.head}>
          <h2>The right people around the <em>right problem.</em></h2>
          <p className={s.body}>Some problems aren’t projects. They’re decisions, and they stall when the people who need to make them never get in a room with the same facts.</p>
        </div>
        <div className={s.cols3}>
          {TOPICS.map((t) => (
            <article key={t.n}><span className={s.num}>{t.n}</span><h3>{t.title}</h3><p>{t.body}</p></article>
          ))}
        </div>
      </section>

      <section className={`${s.section} ${s.soft}`} id="formats">
        <Label n="02">Choose a format</Label>
        <div className={s.head}>
          <h2>Built for decisions, <em>not slide decks.</em></h2>
          <p className={s.body}>Every workshop is tailored to your audience and business challenge. Final scope is agreed before we start.</p>
        </div>
        <div className={s.formats}>
          {WORKSHOP_FORMATS.map((f) => (
            <article key={f.id} className={s.format}>
              <h3>{f.name}</h3>
              {showPrices ? (
                <>
                  <span className={s.fromLabel}>From</span>
                  <div className={s.price}>{usd(f.from)}</div>
                  {mode === 'draft' && <span className={s.draftBadge}>Draft price · hidden in production</span>}
                </>
              ) : (
                <div className={s.priceScoped}>Scoped to your team</div>
              )}
              <p>{f.line}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={`${s.section} ${s.dark}`}>
        <Label n="03">What’s included</Label>
        <div className={s.head}>
          <h2>You leave with <em>decisions,</em> not notes.</h2>
          <p className={s.body}>We’ve led this kind of work inside large organizations, including reframing a multi-year AI program into a focused MVP that could prove value in weeks.</p>
        </div>
        <div className={s.cols4}>
          {INCLUDED.map((x, i) => (
            <article key={x}><span className={s.num}>0{i + 1}</span><h3>{x}</h3></article>
          ))}
        </div>
        <div className={s.ctaRow} style={{ marginTop: 48 }}>
          <Link className={s.btnGhostDark} href="/work/enterprise-ai-advisory">Read the enterprise AI case study</Link>
        </div>
      </section>

      <ClosingCta
        kicker="Start with a 15-minute planning call"
        title={<>What decision is your team <em>facing?</em></>}
        body="Tell us who’s involved and what’s at stake. We’ll suggest the right format and what the workshop should produce."
        cta="workshops-footer"
        ctaLabel="Plan your workshop"
        emailSubject="Strategy and innovation workshop"
      />
      <JsonLd nodes={jsonLd} />
    </main>
  );
}

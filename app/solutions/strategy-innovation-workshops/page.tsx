import Link from 'next/link';
import { PRICING, SITE_URL, WORKSHOP_FORMATS, priceMode, usd } from '../config';
import { BookLink, ClosingCta, JsonLd, Label, ORG_ID, SolutionsNav, breadcrumbs, pageMeta } from '../components/chrome';
import s from '../solutions.module.css';
import w from './workshops.module.css';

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

const OUTPUTS = [
  ['01', 'A decision your team can explain', 'The problem, the alternatives and the reasoning behind the direction you choose.'],
  ['02', 'Priorities with tradeoffs', 'What to pursue first, what to defer and what still needs evidence.'],
  ['03', 'An action plan with owners', 'The next steps, who is responsible and how the team will judge progress.'],
];
const QUESTIONS = [
  ['What happens on the planning call?', 'In 15 minutes, we’ll discuss the decision, who needs to be involved and what a useful outcome looks like. We’ll recommend a format and scope the engagement before you commit.'],
  ['Do we need to know which technology to use?', 'No. Bring the business problem and the choices you’re facing. Evaluating build, buy, automation and AI options can be part of the work.'],
  ['What do you need from our team?', 'Access to the relevant context, participation in preparation and the people who can make the decision. We agree on the right attendees and inputs when scoping the session.'],
  ['Is implementation included?', 'The workshop covers preparation, facilitation and documented decisions with an action plan. Implementation is a separate engagement if you want help carrying the work forward.'],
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
      <SolutionsNav cta="workshops-nav" ctaLabel="Plan your workshop" />

      <header className={s.hero}>
        <div className={s.meta}><span>Solutions / Strategy &amp; innovation workshops</span><span>For midmarket + enterprise leadership</span></div>
        <div className={s.heroGrid}>
          <div>
            <h1>Turn complex decisions into <em>clear next steps.</em></h1>
            <p className={s.lead}>Get the people who own the decision in one room. Work through the AI, product or technology choices holding you up, and leave with priorities, owners and a practical action plan.</p>
            <div className={s.ctaRow}>
              <BookLink cta="workshops-hero">Plan your workshop</BookLink>
              <a className={s.btnGhost} href="#formats">Formats{showPrices ? ' + pricing' : ''} ↓</a>
            </div>
            <p className={w.heroNote}>Half-day from $6,000 · Full-day from $10,000<br/>Preparation, facilitation and documented next steps included.</p>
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

      <section className={`${s.section} ${s.soft}`}>
        <div className={w.proof}>
          <div><Label>Relevant advisory experience / Clarke</Label><h2>A smaller first move.<br/><em>A clearer investment decision.</em></h2><p>Justin advised on an enterprise AI initiative at Clarke, helping reframe a multi-year transformation idea as a focused MVP that could prove value in weeks.</p><p>The work clarified scope, ownership and the path to implementation. That is the kind of decision these sessions are designed to help your team make.</p><Link href="/work/enterprise-ai-advisory">Read the advisory case study ↗</Link></div>
          <figure><img src="/work/ai-working-session.jpg" alt="Representative visual of a collaborative strategy session" loading="lazy"/><figcaption>Representative working-session visual. See the case study for Justin’s advisory role and project context.</figcaption></figure>
        </div>
      </section>

      <section className={s.section}>
        <Label n="01">Where workshops help</Label>
        <div className={s.head}>
          <h2>The right people around the <em>right problem.</em></h2>
          <p className={s.body}>Start with the decision holding up progress. We’ll recommend a focus and format so your team can work from the same facts.</p>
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
          <p className={s.body}>Start with a half-day for one focused decision. Choose a full day when several functions, dependencies or competing priorities need working through. Final scope and fees are agreed before we start.</p>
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
              <div className={w.formatDetail}>{f.id === 'half' ? 'Best for a defined question: which AI use case to pilot, which product direction to pursue or which workflow to improve first.' : 'Best when the team needs to align across functions, compare several opportunities and work through the implications together.'}</div>
              <a className={w.formatLink} href="#planning">Discuss this format <span aria-hidden="true">↓</span></a>
            </article>
          ))}
        </div>
        <p className={w.prep}>Both formats include pre-session interviews and preparation, a session designed around your business problem, hands-on facilitation and a documented action plan.</p>
      </section>

      <section className={`${s.section} ${s.dark}`}>
        <Label n="03">What’s included</Label>
        <div className={s.head}>
          <h2>You leave with <em>decisions,</em> not notes.</h2>
          <p className={s.body}>A useful session makes the next move easier to fund, communicate and carry out. These are the outputs we work toward with your team.</p>
        </div>
        <ol className={w.outputs}>{OUTPUTS.map(([n, title, body]) => <li key={n}><span>{n}</span><h3>{title}</h3><p>{body}</p></li>)}</ol>
      </section>

      <section className={s.section}>
        <Label n="04">Before you book</Label>
        <div className={s.head}><h2>A few practical <em>questions.</em></h2></div>
        <div className={w.faq}>{QUESTIONS.map(([q, answer]) => <details key={q}><summary>{q}</summary><p>{answer}</p></details>)}</div>
      </section>

      <ClosingCta
        id="planning"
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

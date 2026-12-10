import Link from 'next/link';
import { AGENCY_PACKAGES, BOOKING, AGENCY_VIDEO, PACKAGE_ROWS, PRICING, SITE_URL, priceMode, usd } from '../config';
import { BookLink, ClosingCta, JsonLd, Label, ORG_ID, SolutionsNav, breadcrumbs, pageMeta } from '../components/chrome';
import Ecosystem from '../components/Ecosystem';
import OpportunityExplorer from '../components/OpportunityExplorer';
import VideoSlot from '../components/VideoSlot';
import RoiCalculator from '../components/RoiCalculator';
import { readShared } from '../components/roi';
import s from '../solutions.module.css';

const PATH = '/solutions/insurance';
const TITLE = 'Insurance Agency Growth — WRKSTREAM';
const DESCRIPTION =
  'Growth for independent P&C agencies: curated prospects matched to your carrier appetite, cross-sell opportunities in your book, and a digital presence that gets found.';

export const metadata = pageMeta(PATH, TITLE, DESCRIPTION);

const ENGINES = [
  { n: '01', tag: 'Acquire', title: 'Win new customers', body: 'Curated business prospects in your territory that look like the accounts you already write well and fit your carriers’ appetite.', outcome: 'More of the right new business' },
  { n: '02', tag: 'Expand', title: 'Grow the accounts you have', body: 'A structured look at your book to find coverage gaps and cross-sell conversations your producers can start this quarter.', outcome: 'More revenue per client' },
  { n: '03', tag: 'Attract', title: 'Be easier to find', body: 'A modern website, accurate listings and search visibility, so the businesses looking for an agency like yours can find you.', outcome: 'More inbound opportunities' },
];

const PILLARS = [
  { n: '01', title: 'Growth intelligence', body: 'Book analysis, carrier-appetite mapping, curated prospects and cross-sell opportunities.', outcome: 'Know where to focus' },
  { n: '02', title: 'Digital presence', body: 'Website, search and AI-search visibility, business listings and conversion analytics.', outcome: 'Get found and chosen' },
  { n: '03', title: 'Technology + operations', body: 'Get more from your AMS and CRM, connect the tools you have and automate repetitive work.', outcome: 'Less busywork' },
  { n: '04', title: 'AI enablement', body: 'Readiness, the right tools, setup, team training and sensible usage guidelines.', outcome: 'Use AI safely and well' },
];

const FAQ = [
  ['Are these leads?', 'No. We deliver curated prospects: businesses that match your territory, your experience and your carriers’ appetite. They are not people who have asked for a quote. Your producers make the first contact, and we help you prioritize who to call first.'],
  ['Are the prospects exclusive to my agency?', 'We don’t resell the same curated prospects to a competing agency during your agreed campaign period. That isn’t market-wide exclusivity: other agencies can still find and approach the same businesses on their own.'],
  ['How do you handle our book-of-business data?', 'Before any work starts, we agree in writing what data we can access, how it is transferred securely, how long we keep it and when it is deleted. We only use it for your engagement, and AI tools are used only where we’ve agreed they can be, with a person reviewing the output. Please don’t upload client data through this website.'],
  ['How do you know a prospect fits our carriers?', 'We map the appetite guidance you share for your appointed carriers against each prospect’s profile. That gives a potential fit, not an underwriting decision: your producers and the carrier make the final call.'],
  ['Do we need to change our AMS or CRM?', 'No. We start with the systems you already use. Integrations and automations depend on the access your vendors allow, which we confirm before committing to anything.'],
  ['What exactly is included?', 'Each package is defined in a statement of work: prospect counts, website pages, revision rounds, integrations, support hours and any third-party costs. There is no open-ended “unlimited” support, so you always know what you’re getting.'],
  ['Who owns the work?', 'Your client data always stays yours. Ownership of website content, delivered prospect lists, and hosting or software accounts is spelled out in your agreement before work begins, so there are no surprises later.'],
  ['Can you guarantee new policies or search rankings?', 'No, and you should be wary of anyone who does. We improve how you find, prioritize and attract opportunities; results depend on your market, your carriers and your team’s follow-through.'],
];

export default async function InsuranceAgencyPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const shared = readShared(await searchParams);
  const mode = priceMode(PRICING.agencyPackages.publish);
  const showPrices = mode !== 'hidden';

  const jsonLd = [
    {
      '@type': 'Service',
      '@id': `${SITE_URL}${PATH}#service`,
      name: 'Insurance agency growth program',
      serviceType: 'Business growth consulting for independent insurance agencies',
      description: DESCRIPTION,
      url: `${SITE_URL}${PATH}`,
      provider: { '@id': ORG_ID },
      areaServed: { '@type': 'Country', name: 'United States' },
      audience: { '@type': 'BusinessAudience', audienceType: 'Independent property and casualty insurance agencies' },
      ...(mode === 'published' && {
        offers: AGENCY_PACKAGES.map((p) => ({ '@type': 'Offer', name: p.name, price: p.price, priceCurrency: 'USD' })),
      }),
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
    breadcrumbs([['Home', '/'], ['Solutions', '/solutions'], ['Insurance agencies', PATH]]),
  ];

  return (
    <main className={s.page}>
      <SolutionsNav href={BOOKING.agency} cta="agency-nav" ctaLabel="Book a call" />

      <header className={s.hero}>
        <div className={s.meta}><span>Solutions / Independent P&amp;C agencies</span><span>For agency principals</span></div>
        <div className={s.heroGrid}>
          <div>
            <h1>Your next customer shouldn’t be a <em>guessing game.</em></h1>
            <p className={s.lead}>Find new business, uncover opportunities in your existing book, and modernize the way your agency grows.</p>
            <div className={s.ctaRow}>
              <BookLink href={BOOKING.agency} cta="agency-hero">Schedule a growth conversation</BookLink>
              <a className={s.btnGhost} href="#how-it-works">See how it works ↓</a>
            </div>
            <p className={s.heroNote}>Curated prospects · Cross-sell insight · Built on the systems you already use</p>
          </div>
          <aside className={s.brief} aria-label="Illustrative opportunity brief">
            <div className={s.briefTop}><span>Opportunity brief</span><b>Illustrative</b></div>
            <h3>Commercial landscaping company</h3>
            <p className={s.briefSub}>Surfaced because it matches your book, your carriers and your market.</p>
            <dl className={s.briefRows}>
              <div><dt>Territory</dt><dd>Inside your core area</dd></div>
              <div><dt>Agency experience</dt><dd>Similar accounts in book</dd></div>
              <div><dt>Potential coverage</dt><dd>GL · Auto · WC</dd></div>
              <div><dt>Next action</dt><dd>Producer outreach</dd></div>
            </dl>
            <p className={s.briefFoot}>Fictional example · not a lead or underwriting decision</p>
          </aside>
        </div>
      </header>

      {(AGENCY_VIDEO.src || process.env.NODE_ENV !== 'production') && (
        <section className={`${s.section} ${s.videoSection}`} id="video" aria-labelledby="video-title">
          <Label>Watch / {AGENCY_VIDEO.length}</Label>
          <div className={s.head}>
            <h2 id="video-title">See what the program looks like <em>for your agency.</em></h2>
            <p className={s.body}>A short walkthrough of how it works, what your team does (very little) and what you get out of it. No technical background needed.</p>
          </div>
          <VideoSlot
            src={AGENCY_VIDEO.src}
            poster={AGENCY_VIDEO.poster}
            captions={AGENCY_VIDEO.captions}
            length={AGENCY_VIDEO.length}
            title="How WRKSTREAM helps your agency grow"
            placeholder={process.env.NODE_ENV !== 'production'}
          />
        </section>
      )}

      <section className={s.section} id="how-it-works">
        <Label n="01">Three ways to grow</Label>
        <div className={s.head}>
          <h2>More than a list of <em>names.</em></h2>
          <p className={s.body}>Most agencies grow by referral and hope. We give your producers a clear, prioritized view of where the next accounts are coming from, and make sure you’re easy to find when prospects come looking.</p>
        </div>
        <div className={s.cols3}>
          {ENGINES.map((e) => (
            <article key={e.n}>
              <span className={s.num}>{e.n} / {e.tag.toUpperCase()}</span>
              <h3>{e.title}</h3>
              <p>{e.body}</p>
              <span className={s.outcome}>→ {e.outcome}</span>
            </article>
          ))}
        </div>
      </section>

      <section className={`${s.section} ${s.dark}`}>
        <Label n="02">How opportunities are found</Label>
        <div className={s.triGrid}>
          <div>
            <h2>Three sources. One <em>prioritized</em> list.</h2>
            <p className={s.body}>We combine your authorized book-of-business data, your carriers’ appetite and local market research, then rank opportunities so your producers know who to call first and why.</p>
            <svg className={s.venn} viewBox="0 0 340 250" aria-hidden="true">
              <circle cx="122" cy="92" r="80" fill="#326bff" fillOpacity=".28" stroke="#7fa0ff" />
              <circle cx="218" cy="92" r="80" fill="#32c896" fillOpacity=".22" stroke="#32c896" />
              <circle cx="170" cy="164" r="80" fill="#f04455" fillOpacity=".2" stroke="#ff8f9a" />
              <g fill="#fff" fontFamily="var(--font-geist-mono), monospace" fontSize="10.5" letterSpacing="1" textAnchor="middle">
                <text x="96" y="70">YOUR BOOK</text>
                <text x="246" y="70">CARRIER APPETITE</text>
                <text x="170" y="214">MARKET DATA</text>
                <text x="170" y="122" fontWeight="700" fill="#fff">OPPORTUNITY</text>
              </g>
            </svg>
            <ul className={s.vennLegend}>
              <li><i style={{ background: '#7fa0ff' }} /><span><b>Your book</b>Who you insure today, where you win and where the gaps are.</span></li>
              <li><i style={{ background: '#32c896' }} /><span><b>Carrier appetite</b>The classes and risks your appointed carriers want to write.</span></li>
              <li><i style={{ background: '#ff8f9a' }} /><span><b>Market intelligence</b>Local businesses and signals such as growth, hiring and new locations.</span></li>
            </ul>
          </div>
          <OpportunityExplorer />
        </div>
      </section>

      <section className={`${s.section} ${s.blue}`}>
        <Label n="03">One connected partner</Label>
        <div className={s.head}>
          <h2>Growth is a system, <em>not a campaign.</em></h2>
          <p className={s.body}>You get a strategist, analyst, web specialist and technology advisor in one partner, without hiring another department. Technology and AI are how we get you there, not what you’re buying.</p>
        </div>
        <div className={s.cols4}>
          {PILLARS.map((p) => (
            <article key={p.n}>
              <span className={s.num}>{p.n}</span>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
              <span className={s.outcome}>→ {p.outcome}</span>
            </article>
          ))}
        </div>
      </section>

      <section className={`${s.section} ${s.soft}`} id="packages">
        <Label n="04">Choose a starting point</Label>
        <div className={s.head}>
          <h2>Start where it will <em>pay off</em> first.</h2>
          <p className={s.body}>Begin with a focused foundation or go straight to an ongoing partnership. Final scope{showPrices ? ' and pricing are' : ' and pricing are set after a short conversation and'} confirmed in writing before any work begins.</p>
        </div>
        <div className={s.packages}>
          {AGENCY_PACKAGES.map((p) => (
            <article key={p.id} className={`${s.pkg} ${p.featured ? s.pkgFeatured : ''}`} aria-labelledby={`pkg-${p.id}`}>
              {p.badge && <span className={s.pkgBadge}>{p.badge}</span>}
              <span className={s.pkgTag}>{p.tag}</span>
              <h3 id={`pkg-${p.id}`}>{p.name}</h3>
              <p className={s.pkgSummary}>{p.summary}</p>
              {showPrices ? (
                <div>
                  <div className={s.price}>{usd(p.price)}</div>
                  <p className={s.cadence}>{p.cadence}</p>
                  {mode === 'draft' && <span className={s.draftBadge}>Draft price · hidden in production</span>}
                </div>
              ) : (
                <div>
                  <div className={s.priceScoped}>Scoped to your agency</div>
                  <p className={s.cadence}>{p.cadence}</p>
                </div>
              )}
              <dl className={s.pkgRows}>
                {PACKAGE_ROWS.map((r) => (
                  <div key={r.key}><dt>{r.label}</dt><dd>{p.rows[r.key]}</dd></div>
                ))}
              </dl>
              <BookLink href={BOOKING.agency} cta={`agency-package-${p.id}`} variant={p.featured ? 'primary' : 'ghost'}>Discuss {p.name.replace('Growth ', '')}</BookLink>
              {showPrices && <a className={s.pkgCalcLink} href={`#roi-${p.id}`}>Run the numbers ↓</a>}
            </article>
          ))}
        </div>
        <p className={s.fine}>
          Prospect counts, page limits, revision rounds, integration prerequisites, support hours, hosting and data
          costs, ownership and exclusions are defined in each statement of work. No unlimited support. If you move up
          a package, completed work that carries over is credited.
        </p>
      </section>

      <section className={`${s.section} ${s.dark}`}>
        <Label n="05">Proof, not promises</Label>
        <div className={s.head}>
          <h2>Nothing new to learn.<br /><em>We run it for you.</em></h2>
          <p className={s.body}>Your team keeps the tools it already uses. Behind the scenes, our own technology connects them, finds the opportunities and keeps everything running, so you get the results without logging into another system.</p>
        </div>
        <Ecosystem />
        <Link className={s.proofWide} href="/work/sertler-associates">
          <img loading="lazy" decoding="async" src="/work/sertler-website.jpg" alt="Sertler & Associates website displayed on a laptop" />
          <div>
            <span className={s.num}>Already running at an independent agency</span>
            <h3>Sertler &amp; Associates</h3>
            <p>A dated website became a multilingual digital front door, connected to the agency’s systems so new business is routed to the right producer automatically.</p>
            <span className={s.proofLink}>Read the case study →</span>
          </div>
        </Link>
      </section>

      <section className={`${s.section} ${s.soft}`} id="roi">
        <Label n="06">Explore the economics</Label>
        <div className={s.head}>
          <h2>What would growth be <em>worth</em> to you?</h2>
          <p className={s.body}>Pick a package and plug in your own numbers to see how many new accounts it would take to pay for it. It’s a starting point for a conversation, not a forecast.</p>
        </div>
        <RoiCalculator
          packages={showPrices ? AGENCY_PACKAGES.map(({ id, name, price, cadence }) => ({ id, name, price, cadence })) : []}
          defaultPackage={AGENCY_PACKAGES.find((p) => p.featured)?.id ?? AGENCY_PACKAGES[0].id}
          defaultInvestment={10000}
          shared={shared}
        />
      </section>

      <section className={s.section}>
        <Label n="07">Questions worth asking</Label>
        <div className={s.head}>
          <h2>Straight <em>answers.</em></h2>
          <p className={s.body}>If your question isn’t here, ask it on a call. We’d rather tell you we’re not the right fit than oversell.</p>
        </div>
        <div className={s.faq}>
          {FAQ.map(([q, a]) => (
            <details key={q}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </div>
      </section>

      <ClosingCta
        href={BOOKING.agency}
        kicker="Start with a 15-minute conversation"
        title={<>Let’s find your next <em>growth opportunity.</em></>}
        body="Tell us about your agency, your carriers and where you want to grow. We’ll tell you honestly whether we can help."
        cta="agency-footer"
        ctaLabel="Schedule a growth conversation"
        emailSubject="Agency growth"
      />
      <JsonLd nodes={jsonLd} />
    </main>
  );
}

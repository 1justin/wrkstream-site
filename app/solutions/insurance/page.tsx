import Link from 'next/link';
import { AGENCY_PACKAGES, BOOKING, AGENCY_VIDEO, PRICING, SITE_URL, SYSTEM_PAYMENT_OPTIONS, priceMode } from '../config';
import { BookLink, ClosingCta, JsonLd, Label, ORG_ID, SolutionsNav, breadcrumbs, pageMeta } from '../components/chrome';
import AgencyReviewForm from '../components/AgencyReviewForm';
import AgencyPricing from '../components/AgencyPricing';
import a from './agency.module.css';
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
  { title: 'Find the right prospects', body: 'Prioritized businesses that fit your territory, experience and carrier appetite.' },
  { title: 'Grow existing accounts', body: 'Coverage gaps and cross-sell conversations worth your producers’ time.' },
  { title: 'Get found and chosen', body: 'A stronger website and search presence for the customers you want.' },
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
    <main className={`${s.page} ${a.page}`}>
      <SolutionsNav href={BOOKING.agency} cta="agency-nav" ctaLabel="Book a call" />

      <header className={`${s.hero} ${a.hero}`}>
        <div className={s.meta}><span>Solutions / Independent P&amp;C agencies</span><span>For agency principals</span></div>
        <div className={`${s.heroGrid} ${a.heroGrid}`}>
          <div>
            <h1>Your next customer shouldn’t be a <em>guessing game.</em></h1>
            <p className={s.lead}>Give your producers a clearer view of who to contact, uncover opportunities in your book, and make your agency easier to find and choose.</p>
            <div className={s.ctaRow}>
              <BookLink href={BOOKING.agency} cta="agency-hero">Talk about agency growth</BookLink>
              <Link className={s.btnGhost} href="/agency-technology-index" data-cta="agency-ati-hero">Take the free Agency Technology Index</Link>
            </div>
            <p className={s.heroNote}>A managed service, built around the systems you already use. Allow 30 minutes for a growth conversation.</p>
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

      <section className={a.relationships} aria-label="Featured agency work and insurance design partners">
        <div className={a.clientName}><span className={a.eyebrow}>Featured agency work</span><Link href="/work/sertler-associates">Sertler <span>&amp; Associates</span></Link></div>
        <div className={a.designPartners}>
          <p className={a.eyebrow}>Insurance design partners</p>
          <div className={a.marks}>
            <img className={a.pekin} src="/brands/pekin.svg" alt="Pekin Insurance" width="156" height="48" />
            <img src="/brands/liberty-mutual.svg" alt="Liberty Mutual" width="172" height="44" />
            <img src="/brands/geico.webp" alt="GEICO" width="150" height="44" />
          </div>
        </div>
      </section>

      <section className={a.clientProof} id="agency-proof" aria-labelledby="client-proof-title">
        <div className={a.clientImage}>
          <img src="/work/sertler-website.jpg" alt="The multilingual Sertler & Associates website on a laptop" width="2752" height="1536" loading="lazy" decoding="async" />
          <p>Featured work / Multilingual website + digital presence</p>
        </div>
        <div className={a.clientStory}>
          <span className={a.eyebrow}>Sertler &amp; Associates</span>
          <h2 id="client-proof-title">A stronger presence.<br /><em>Already getting found.</em></h2>
          <blockquote>
            <p>“WRKSTREAM gave us more than a new website. They helped us present the agency the way we wanted and connected it to how we actually handle new business across our languages, our people, and our systems.”</p>
            <cite>Andy Sertler<span>President, Sertler &amp; Associates</span></cite>
          </blockquote>
          <Link className={a.caseLink} href="/work/sertler-associates">Read the case study</Link>
        </div>
      </section>

      <section className={a.growth} id="how-it-works">
        <Label>Three ways to grow</Label>
        <h2>More than a list of <em>names.</em></h2>
        <div className={a.growthGrid}>
          {ENGINES.map(engine => <article key={engine.title}>
            <h3>{engine.title}</h3>
            <p>{engine.body}</p>
          </article>)}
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

      <section className={`${s.section} ${s.soft}`} id="packages">
        <Label>Choose a starting point</Label>
        <div className={s.head}>
          <h2>Build for the <em>whole year.</em></h2>
          <p className={s.body}>For agencies ready to build and keep improving, Growth System brings the work into one year-long partnership. Focused projects are available too. Final scope{showPrices ? ' and pricing are' : ' and pricing are set after a short conversation and'} confirmed in writing before any work begins.</p>
        </div>
        <AgencyPricing showPrices={showPrices} draft={mode === 'draft'} />
        <div className={a.scopeNote}>
          <h3>Before you commit, we put the scope in writing.</h3>
          <p>You’ll know the deliverables, delivery schedule, what we need from your team and any third-party costs. Your producers own outreach and the sales conversation. We handle the agreed research, digital work and setup.</p>
          <details><summary>How the work starts</summary><p>We discuss your goals and existing systems, recommend a starting point, then agree the scope, responsibilities, price and timeline. No client records are needed for the initial conversation.</p></details>
        </div>
        <p className={s.fine}>
          Prospect counts, page limits, revision rounds, integration prerequisites, support hours, hosting and data
          costs, ownership and exclusions are defined in each statement of work. No unlimited support. If you move up
          a package, completed work that carries over is credited.
        </p>
      </section>

      <section className={a.review} id="digital-review" aria-labelledby="review-title">
        <div className={a.reviewIntro}>
          <span className={a.eyebrow}>Complimentary / Digital opportunity review</span>
          <h2 id="review-title">What do prospects find<br /><em>when they find you?</em></h2>
          <p>Your website is one part of the picture. Tell us where your business comes from and where you’re active. We’ll look at how your public presence supports the customers you want to win.</p>
          <ul className={a.reviewOutputs}>
            <li><b>What’s working</b><span>The strengths worth building on.</span></li>
            <li><b>What’s getting in the way</b><span>Three improvements to your website or channels.</span></li>
            <li><b>Where to start</b><span>A recommended first action, in a concise opportunity brief.</span></li>
          </ul>
          <p className={a.reviewBoundary}>We look at audience fit, the quality of your content and how easy it is to inquire. Public follower counts provide context, not a measure of sales performance. No private analytics or client records needed.</p>
          <div className={a.sampleBrief}>
            <span className={a.eyebrow}>Inside the brief / Illustrative example</span>
            <h3>You want more contractors.<br />Your website speaks to everyone.</h3>
            <p><b>First move:</b> Give contractors a clear page that explains who you help and makes it easy to start a conversation.</p>
            <small>Fictional example, not a review of a real agency.</small>
          </div>
        </div>
        <AgencyReviewForm preview={process.env.NODE_ENV !== 'production'} />
      </section>

      <section className={`${s.section} ${s.soft}`} id="roi">
        <Label>Explore the economics</Label>
        <div className={s.head}>
          <h2>What would growth be <em>worth</em> to you?</h2>
          <p className={s.body}>Pick a package and plug in your own numbers to see how many new accounts it would take to pay for it. It’s a starting point for a conversation, not a forecast.</p>
        </div>
        <RoiCalculator
          packages={showPrices ? AGENCY_PACKAGES.map(({ id, name, price, cadence }) => ({ id, name, price, cadence: id === 'system' ? '12-month commitment · paid annually' : cadence, ...(id === 'system' ? { paymentOptions: SYSTEM_PAYMENT_OPTIONS } : {}) })) : []}
          defaultPackage={AGENCY_PACKAGES.find((p) => p.featured)?.id ?? AGENCY_PACKAGES[0].id}
          defaultInvestment={10000}
          shared={shared}
        />
      </section>

      {(AGENCY_VIDEO.src || process.env.NODE_ENV !== 'production') && (
        <section className={`${s.section} ${s.videoSection}`} id="video" aria-labelledby="video-title">
          <Label>Watch / {AGENCY_VIDEO.length}</Label>
          <div className={s.head}>
            <h2 id="video-title">See what the program looks like <em>for your agency.</em></h2>
            <p className={s.body}>See what we handle, what your producers do and how the pieces fit together. No technical background needed.</p>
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

      <section className={s.section}>
        <Label>Questions worth asking</Label>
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
        kicker="Start with a 30-minute conversation"
        title={<>Let’s find your next <em>growth opportunity.</em></>}
        body="Tell us about your agency, your carriers and where you want to grow. We’ll tell you honestly whether we can help."
        cta="agency-footer"
        ctaLabel="Talk about agency growth"
        emailSubject="Agency growth"
      />
      <JsonLd nodes={jsonLd} />
    </main>
  );
}

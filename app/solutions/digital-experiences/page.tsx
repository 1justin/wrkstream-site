import Link from 'next/link';
import { BOOKING, SITE_URL } from '../config';
import {
  ASSESSMENT_AREAS, CAPABILITIES, DX_VIDEO, MOMENTS, OFFERINGS, OFFERING_TERMS, PLANS, PLAN_TERMS,
} from '../digital';
import { CASES } from '../../work/projects';
import { BookLink, ClosingCta, JsonLd, Label, ORG_ID, SolutionsNav, breadcrumbs, pageMeta } from '../components/chrome';
import SectionView from '../components/SectionView';
import VideoSlot from '../components/VideoSlot';
import Transformation from '../components/digital/Transformation';
import DigitalEcosystem from '../components/digital/DigitalEcosystem';
import PortalPreview from '../components/digital/PortalPreview';
import AssessmentForm from '../components/digital/AssessmentForm';
import TrackedLink from '../components/digital/TrackedLink';
import s from '../solutions.module.css';
import d from '../digital.module.css';

const PATH = '/solutions/digital-experiences';
const START = `${PATH}/start`;
const TITLE = 'Website Design, Digital Experiences & Creative Production | WRKSTREAM';
const DESCRIPTION =
  'Launch, elevate or transform your business with professional website development, creative production, connected business systems and digital performance intelligence.';
const BOOK = BOOKING.digital;

export const metadata = pageMeta(PATH, TITLE, DESCRIPTION, { url: '/og/digital-experiences.jpg', width: 1200, height: 630, alt: 'WRKSTREAM Digital Experiences: good businesses deserve great digital experiences.' });

const usd = (n: number) => `$${n.toLocaleString('en-US')}`;
const caseName = (slug?: string) => CASES.find((c) => c.slug === slug)?.name;

const JOURNEY = [
  ['Choose an offering', 'Pick the starting point that fits, or tell us you’re not sure.'],
  ['Tell us about your business', 'A short structured inquiry. No preparation needed.'],
  ['Confirm requirements + scope', 'A conversation to agree what’s in, what’s out and what matters most.'],
  ['Receive a proposal + timeline', 'A written scope, price and delivery timeline.'],
  ['Approve + submit a deposit', 'Work is scheduled once the proposal is signed and the deposit is in.'],
  ['Collaborate, review + launch', 'Regular reviews, then launch, measurement and a clear handover.'],
];

const GROWTH = [
  'Quarterly campaign planning',
  'Campaign-specific landing pages',
  'Promotional video + digital assets',
  'B2B audience research',
  'Ideal customer profile development',
  'Target company + contact research',
  'CRM configuration',
  'Outreach infrastructure',
  'Campaign measurement',
];

const PORTAL_QUESTIONS = [
  'How is my digital presence performing?',
  'What’s changed since my last review?',
  'What should I pay attention to?',
  'What could I improve next?',
  'What can I do myself?',
  'Where could WRKSTREAM help?',
];

const DIFFERENT = [
  ['Not a template shop', 'We start with what your business could become, then design the experience to get there.'],
  ['Not just a website', 'Positioning, creative, systems, search and measurement are planned together.'],
  ['Not an agency retainer', 'Clearly scoped projects with starting prices, and optional support with defined limits.'],
];

const FAQ: [string, string][] = [
  ['How much does a professional business website cost?', `Our projects start at ${usd(OFFERINGS[0].from)} for a Digital Launch, ${usd(OFFERINGS[1].from)} for a Digital Elevation and ${usd(OFFERINGS[2].from)} for a Digital Transformation. These are starting prices: the final price depends on complexity, integrations and specialist involvement, and is agreed in writing before work begins.`],
  ['Can you improve my existing website rather than start over?', 'Yes. Digital Elevation starts with an assessment of what you have, keeps what works and improves the rest. Rebuilding everything is not always the best use of your budget.'],
  ['Can you help with business positioning and creative direction?', 'Yes. Positioning, messaging and creative direction are part of every offering. For complex brand identity systems, we bring in specialist designers and scope that work separately.'],
  ['Can you work with my existing brand agency?', 'Yes. We regularly turn brand direction from agencies, marketing consultants and fractional CMOs into websites, digital assets, video and interactive experiences. You keep the relationships you trust.'],
  ['Can you connect my website to my CRM or booking platform?', 'Yes. Forms, booking platforms, lead capture and CRM integrations are standard parts of our work. Advanced or custom integrations are scoped separately.'],
  ['Do you create promotional videos and digital assets?', 'Yes. We create promotional and explainer videos, motion graphics, social media brand assets and AI-enhanced imagery made from your own photography, used carefully so it never misrepresents your business.'],
  ['Can you help my business appear in Google, Bing and AI-powered search?', 'We build sites that search engines and AI assistants can crawl and understand: technical SEO, structured data, sitemaps, search console setup and clear, factual content. No one can honestly guarantee rankings, inclusion or AI recommendations, and we don’t.'],
  ['Do you provide ongoing website performance monitoring?', `Yes. Digital Intelligence (${usd(PLANS[1].price)}${PLANS[1].per}) monitors performance and search visibility and turns it into plain-language summaries and prioritized recommendations. Digital Essentials covers hosting and technical health for ${usd(PLANS[0].price)}${PLANS[0].per}.`],
  ['Do you manage social media or execute sales outreach?', 'No. We help you prepare and enable growth (assets, landing pages, research, CRM and outreach infrastructure), but we don’t post daily on your behalf, run your sales department or make ongoing sales calls.'],
  ['How do I start a project?', 'Choose an offering and complete the short project inquiry, or schedule a 15-minute introduction. We confirm scope together, send a proposal and timeline, and begin once it’s approved and the deposit is in.'],
];

export default function DigitalExperiencesPage() {
  const jsonLd = [
    {
      '@type': 'Service',
      '@id': `${SITE_URL}${PATH}#service`,
      name: 'Digital Experiences',
      serviceType: 'Website design and development, digital experience design, creative production, business systems integration, SEO and AI search optimization, website performance monitoring',
      description: DESCRIPTION,
      url: `${SITE_URL}${PATH}`,
      provider: { '@id': ORG_ID },
      areaServed: { '@type': 'Country', name: 'United States' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Digital Experiences offerings',
        itemListElement: [
          ...OFFERINGS.map((o) => ({
            '@type': 'Offer',
            name: o.name,
            description: o.forWho,
            priceSpecification: { '@type': 'PriceSpecification', minPrice: o.from, priceCurrency: 'USD' },
          })),
          ...PLANS.map((p) => ({
            '@type': 'Offer',
            name: p.name,
            description: p.summary,
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              ...(p.startingAt ? { minPrice: p.price } : { price: p.price }),
              priceCurrency: 'USD',
              unitCode: p.per === '/year' ? 'ANN' : 'MON',
            },
          })),
        ],
      },
    },
    { '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    breadcrumbs([['Home', '/'], ['Solutions', '/solutions'], ['Digital Experiences', PATH]]),
  ];

  return (
    <main className={`${s.page} ${d.page}`}>
      <SolutionsNav href={BOOK} cta="dx-nav" ctaLabel="Book a call" />

      {/* ---------- hero ---------- */}
      <header className={`${s.hero} ${d.hero}`}>
        <div className={s.meta}><span>WRKSTREAM / Digital Experiences</span><span>Strategy · Design · Technology · Creative</span></div>
        <div className={d.heroGrid}>
          <div className={d.heroCopy}>
            <h1>Good businesses deserve <em>great digital experiences.</em></h1>
            <p className={s.lead}>Whether you’re starting something new, growing an established business or reimagining what’s possible, we bring together strategy, design, technology and creative production to help you take the next step.</p>
            <p className={d.statement}>From the first impression to everything that happens next.</p>
            <div className={s.ctaRow}>
              <a className={s.btnPrimary} href="#offerings">Explore Our Offerings <span aria-hidden="true">↓</span></a>
              <Link className={s.btnGhost} href="/work">View Our Work <span aria-hidden="true">→</span></Link>
            </div>
          </div>
          <div className={d.collage} aria-label="Recent work: TEMPLE 22, The Paddle House at Goose Hill and Universe Companion" role="img">
            <figure className={`${d.shot} ${d.shotA}`}><div className={d.mockBar}><i /><i /><i /><span>temple22.com</span></div><img src="/work/temple-22/home.jpg" alt="" width={1600} height={1000} fetchPriority="high" /></figure>
            <figure className={`${d.shot} ${d.shotB}`}><div className={d.mockBar}><i /><i /><i /><span>playatgoosehill.com</span></div><img src="/work/goose-hill/home.jpg" alt="" width={1600} height={1000} fetchPriority="high" /></figure>
            <figure className={`${d.shot} ${d.shotC}`}><div className={`${d.mockBar} ${d.mockBarDark}`}><i /><i /><i /><span>universecompanion.com</span></div><img src="/work/universe-companion/home-dark.jpg" alt="" width={1400} height={1326} /></figure>
            <span className={d.collageTag}>Recent work</span>
          </div>
        </div>
        <ul className={d.capStrip} aria-label="What we bring together">
          {['Positioning', 'Design', 'Development', 'Creative', 'Connectivity', 'Growth'].map((c) => <li key={c}>{c}</li>)}
        </ul>
      </header>

      {/* ---------- video ---------- */}
      {(DX_VIDEO.src || process.env.NODE_ENV !== 'production') && (
        <SectionView name="dx-video" className={`${s.section} ${s.videoSection}`} id="video" aria-labelledby="video-title">
          <Label>Watch / {DX_VIDEO.length}</Label>
          <div className={s.head}>
            <h2 id="video-title">See what a connected digital presence <em>can do for a business.</em></h2>
            <p className={s.body}>A short introduction to how we bring strategy, design, technology and creative production together.</p>
          </div>
          <VideoSlot
            event="Digital experiences video played"
            src={DX_VIDEO.src}
            poster={DX_VIDEO.poster}
            captions={DX_VIDEO.captions}
            length={DX_VIDEO.length}
            title="WRKSTREAM Digital Experiences"
            placeholder={process.env.NODE_ENV !== 'production'}
          />
        </SectionView>
      )}

      {/* ---------- 01 transformation ---------- */}
      <SectionView name="dx-transformation" className={`${s.section} ${d.tfSection}`} id="transformation" aria-labelledby="tf-title">
        <Label n="01">The gap</Label>
        <div className={s.head}>
          <h2 id="tf-title">From functional but forgettable <em>to distinctive and connected.</em></h2>
          <p className={s.body}>Your business may already have a website, a brand, photography and the tools you need to operate. But are those pieces working together to create the experience your business deserves?</p>
        </div>
        <Transformation />
        <p className={d.closer}>We bridge the gap between what your business has today <em>and what it could become.</em></p>
      </SectionView>

      {/* ---------- 02 business moments ---------- */}
      <section className={`${s.section} ${s.soft}`} id="moments" aria-labelledby="moments-title">
        <Label n="02">Where you are</Label>
        <div className={s.head}>
          <h2 id="moments-title">What’s next for <em>your business?</em></h2>
          <p className={s.body}>We don’t sort clients by size or industry. We start with the moment your business is in, and what it needs to take the next step.</p>
        </div>
        <ol className={d.moments}>
          {MOMENTS.map((m, i) => {
            const ex = caseName(m.example);
            const off = OFFERINGS.find((o) => o.id === m.offering)!;
            return (
              <li key={m.id}>
                <span className={d.mNum}>0{i + 1}</span>
                <h3>{m.name}</h3>
                <p>{m.body}</p>
                <div className={d.mLinks}>
                  <TrackedLink href={`${START}?moment=${m.id}&offering=${off.id}`} event="DX moment selected" props={{ moment: m.id }}>Often starts with {off.name} →</TrackedLink>
                  {ex && <Link href={`/work/${m.example}`}>See it: {ex} →</Link>}
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* ---------- 03 capabilities ---------- */}
      <section className={s.section} id="capabilities" aria-labelledby="cap-title">
        <Label n="03">What we bring together</Label>
        <div className={s.head}>
          <h2 id="cap-title">Everything <em>working together.</em></h2>
          <p className={s.body}>Six capabilities, planned as one system. We lead the work end to end and collaborate with specialist designers, brand strategists and creative partners when a project calls for it.</p>
        </div>
        <div className={d.caps}>
          {CAPABILITIES.map((c, i) => (
            <article key={c.id}>
              <span className={d.capNum}>{String(i + 1).padStart(2, '0')}</span>
              <h3>{c.name}</h3>
              <p>{c.body}</p>
            </article>
          ))}
        </div>
        <div className={d.different}>
          <h3>How we’re different from a traditional web design agency</h3>
          <ul>{DIFFERENT.map(([t, b]) => <li key={t}><b>{t}.</b> {b}</li>)}</ul>
        </div>
      </section>

      {/* ---------- 04 ecosystem ---------- */}
      <SectionView name="dx-ecosystem" className={`${s.section} ${s.dark}`} id="ecosystem" aria-labelledby="eco-title">
        <Label n="04">Beyond the website</Label>
        <div className={s.head}>
          <h2 id="eco-title">One brand.<br /><em>An entire digital ecosystem.</em></h2>
          <p className={`${s.body} ${d.onDark}`}>Most website projects end when the website goes live. We help establish a connected digital presence that works across the places your customers discover, evaluate and engage with your business.</p>
        </div>
        <DigitalEcosystem />
      </SectionView>

      {/* ---------- 05 offerings ---------- */}
      <SectionView name="dx-offerings" className={s.section} id="offerings" aria-labelledby="offerings-title">
        <Label n="05">Project offerings</Label>
        <div className={s.head}>
          <h2 id="offerings-title">Find the right <em>starting point.</em></h2>
          <p className={s.body}>Three clearly scoped ways to begin, priced for business outcomes rather than production hours. Every project starts with a conversation to confirm scope.</p>
        </div>
        <div className={d.offers}>
          {OFFERINGS.map((o) => (
            <article key={o.id} className={`${d.offer} ${o.featured ? d.offerFeatured : ''}`}>
              <span className={d.offerTag}>{o.tagline}</span>
              <h3>{o.name}</h3>
              <p className={d.offerPrice}><small>Starting at</small>{usd(o.from)}</p>
              <p className={d.offerFor}>{o.forWho}</p>
              <ul>{o.deliverables.map((x) => <li key={x}>{x}</li>)}</ul>
              <div className={d.offerFoot}>
                <TrackedLink className={o.featured ? s.btnPrimary : s.btnGhost} href={`${START}?offering=${o.id}`} event="DX offering selected" props={{ offering: o.id, where: 'offerings' }}>{o.cta} <span aria-hidden="true">→</span></TrackedLink>
                {o.example && <Link className={d.offerEx} href={`/work/${o.example}`}>Example: {caseName(o.example)} →</Link>}
              </div>
            </article>
          ))}
        </div>
        <p className={s.fine}>{OFFERING_TERMS}</p>
      </SectionView>

      {/* ---------- 06 journey ---------- */}
      <section className={`${s.section} ${s.soft}`} id="process" aria-labelledby="process-title">
        <Label n="06">How it works</Label>
        <div className={s.head}>
          <h2 id="process-title">Simple to start.<br /><em>Clear all the way through.</em></h2>
          <p className={s.body}>No complicated menus, no open-ended hourly billing. A structured inquiry, an agreed scope and a proposal you can say yes to.</p>
        </div>
        <ol className={d.journey}>
          {JOURNEY.map(([t, b], i) => <li key={t}><span>{String(i + 1).padStart(2, '0')}</span><h3>{t}</h3><p>{b}</p></li>)}
        </ol>
        <div className={s.ctaRow}>
          <TrackedLink className={s.btnPrimary} href={START} event="DX intake opened" props={{ where: 'process' }}>Start a Project <span aria-hidden="true">→</span></TrackedLink>
          <BookLink variant="ghost" href={BOOK} cta="dx-process">Schedule an Introduction</BookLink>
        </div>
      </section>

      {/* ---------- 07 recurring ---------- */}
      <SectionView name="dx-plans" className={s.section} id="ongoing" aria-labelledby="ongoing-title">
        <Label n="07">After launch</Label>
        <div className={s.head}>
          <h2 id="ongoing-title">Your digital presence <em>shouldn’t stand still.</em></h2>
          <p className={s.body}>Optional ongoing support that helps you understand how your digital presence is performing and what to improve next. Automated intelligence, defined support and separately scoped execution. Not outsourced marketing administration.</p>
        </div>
        <div className={d.plans}>
          {PLANS.map((p) => (
            <article key={p.id} className={`${d.plan} ${p.featured ? d.planFeatured : ''}`}>
              <h3>{p.name}</h3>
              <p className={d.planPrice}>{p.startingAt && <small>Starting at</small>}{usd(p.price)}<span>{p.per}</span></p>
              <p className={d.planSum}>{p.summary}</p>
              <ul>{p.includes.map((x) => <li key={x}>{x}</li>)}</ul>
              <TrackedLink className={d.planLink} href={`${START}?type=plan&plan=${p.id}`} event="DX plan interest" props={{ plan: p.id }}>Ask about {p.name} →</TrackedLink>
            </article>
          ))}
        </div>
        <p className={s.fine}>{PLAN_TERMS}</p>
      </SectionView>

      {/* ---------- 08 portal ---------- */}
      <SectionView name="dx-portal" className={`${s.section} ${s.soft} ${d.portalSection}`} id="portal" aria-labelledby="portal-title">
        <Label n="08">Coming next</Label>
        <div className={s.head}>
          <h2 id="portal-title">See your whole digital presence <em>in one place.</em></h2>
          <p className={s.body}>We’re building a WRKSTREAM client portal: traffic, Google and Bing search performance, keyword visibility, inquiries, site health and AI-assisted recommendations, with summaries delivered weekly, every other week, monthly or quarterly. This is an early preview with fictional data.</p>
        </div>
        <div className={d.portalGrid}>
          <PortalPreview />
          <aside className={d.portalSide}>
            <h3>Built to answer</h3>
            <ul className={d.qList}>{PORTAL_QUESTIONS.map((q) => <li key={q}>{q}</li>)}</ul>
            <div className={d.digest}>
              <span className={d.digestTop}>Your summary · <b>Monthly</b> <i>Illustrative</i></span>
              <p><b>Search visibility is up.</b> Two pages gained ground for terms your customers use.</p>
              <p><b>One page loads slowly on phones.</b> Fixing it is a small, defined task.</p>
              <span className={d.digestFoot}>Recommendations separate what we observed from what we think is worth testing. No guaranteed outcomes.</span>
            </div>
          </aside>
        </div>
      </SectionView>

      {/* ---------- 09 growth enablement ---------- */}
      <section className={s.section} id="growth" aria-labelledby="growth-title">
        <Label n="09">Growth enablement</Label>
        <div className={d.growth}>
          <div>
            <h2 id="growth-title">Ready when it’s <em>time to grow.</em></h2>
            <p className={s.body}>We help you build the infrastructure behind a growth push, so campaigns launch quickly and can be measured properly. Scoped per campaign.</p>
            <p className={d.boundary}>We prepare and enable campaigns. We don’t run your sales department, make ongoing sales calls or manage daily social media.</p>
          </div>
          <ul className={d.growthList}>{GROWTH.map((g) => <li key={g}>{g}</li>)}</ul>
        </div>
      </section>

      {/* ---------- 10 assessment ---------- */}
      <SectionView name="dx-assessment" className={`${s.section} ${s.blue}`} id="assessment" aria-labelledby="assess-title">
        <Label n="10">Digital opportunity assessment</Label>
        <div className={d.assess}>
          <div>
            <h2 id="assess-title">How much potential is hiding in <em>your digital presence?</em></h2>
            <p className={d.assessBody}>Share your website and we’ll review it across six areas, then walk you through what we found and where the biggest opportunities are. A practical, human review, not an automated score.</p>
            <ul className={d.assessAreas}>{ASSESSMENT_AREAS.map(([t, q]) => <li key={t}><b>{t}</b><span>{q}</span></li>)}</ul>
          </div>
          <div className={d.assessCard}>
            <h3>Request an assessment</h3>
            <AssessmentForm />
          </div>
        </div>
      </SectionView>

      {/* ---------- 11 partnerships ---------- */}
      <section className={`${s.section} ${d.partner}`} id="partners" aria-labelledby="partner-title">
        <div className={d.partnerInner}>
          <span className={d.partnerTag}>For agencies, consultants + fractional CMOs</span>
          <h2 id="partner-title">Great strategy deserves <em>great execution.</em></h2>
          <div className={d.partnerBody}>
            <p>Already working with a brand agency, marketing consultant or fractional CMO? We collaborate with strategic partners to turn brand direction into compelling websites, digital assets, video content and interactive experiences.</p>
            <p><b>Keep the relationships you trust. We’ll help bring the vision to life.</b></p>
            <TrackedLink className={s.btnGhost} href={`${START}?type=partnership`} event="DX partnership interest">Explore a Partnership <span aria-hidden="true">→</span></TrackedLink>
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className={`${s.section} ${s.soft}`} id="faq" aria-labelledby="faq-title">
        <Label n="11">Questions</Label>
        <div className={s.head}>
          <h2 id="faq-title">Straight <em>answers.</em></h2>
          <p className={s.body}>WRKSTREAM is a lean, technology-enabled digital experience studio. We help businesses establish, elevate or transform their digital presence by bringing positioning, design, development, creative production, connected systems, discoverability and performance intelligence together.</p>
        </div>
        <div className={s.faq}>
          {FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
        </div>
      </section>

      <ClosingCta
        href={BOOK}
        kicker="Start a project"
        title={<>Whatever’s next for your business, <em>let’s bring it to life.</em></>}
        body="Starting something new? Growing an established business? Reimagining your brand? Turning an idea into something extraordinary? Let’s explore what your digital experience could become."
        cta="dx-footer"
        ctaLabel="Schedule an Introduction"
        emailSubject="Digital Experiences"
        start={{ href: START, label: 'Start a Project' }}
      />
      <JsonLd nodes={jsonLd} />
    </main>
  );
}

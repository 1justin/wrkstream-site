import { BOOKING, ENV_VIDEO, SITE_URL, TRELLIS } from '../config';
import { BookLink, ClosingCta, JsonLd, Label, ORG_ID, SolutionsNav, breadcrumbs, pageMeta } from '../components/chrome';
import Icon, { type IconName } from '../components/Icon';
import SectionView from '../components/SectionView';
import VideoSlot from '../components/VideoSlot';
import s from '../solutions.module.css';
import x from '../industry.module.css';

/*
 * Environmental + waste: WRKSTREAM as the technology partner for landfill,
 * transfer, hauling, recycling and environmental services operators.
 * The customer is the hero; WRKSTREAM is the partner; Trellis shows what we
 * build (toggled by TRELLIS.publish in config).
 *
 * Copy rules: outcomes before capabilities. Opportunities are illustrative,
 * not completed customer work. No testimonials, logos, verified integrations,
 * performance claims or new pricing. We work alongside IT providers and do
 * not offer help desk, cybersecurity monitoring or infrastructure management.
 * Regulatory work is organizing and tracking, never legal or compliance advice.
 */

const PATH = '/solutions/environmental-waste';
const TITLE = 'Technology Partner for Environmental & Waste Companies | WRKSTREAM';
const DESCRIPTION =
  'WRKSTREAM is the technology partner for landfill, transfer, hauling, recycling and environmental services operators: technology strategy, systems integration, automation, AI and custom software, as an advisor, a project team or a fractional technology office.';
const BOOK = BOOKING.environmental;
const SHOW_TRELLIS = TRELLIS.publish || process.env.NODE_ENV !== 'production';

export const metadata = pageMeta(PATH, TITLE, DESCRIPTION);

const PROBLEMS = [
  { n: '01', title: 'Systems that don’t talk to each other', body: 'Scale house, ticketing, billing, dispatch and accounting, bridged by re-keying, spreadsheets and the people who know the workarounds.' },
  { n: '02', title: 'Paperwork that slows everything down', body: 'Profiles, approvals, permits, quotes and reports that move by email and wait on whoever has time to look.' },
  { n: '03', title: 'Knowledge in a few people’s heads', body: 'How each site, permit and process really works often lives with long-tenured staff. When they’re out, or retire, the business feels it.' },
];

const OPPORTUNITIES: { icon: IconName; title: string; body: string }[] = [
  { icon: 'clipboard', title: 'Waste acceptance', body: 'Streamline document reviews, waste profiling and approval workflows.' },
  { icon: 'link', title: 'Connected operations', body: 'Connect scale house, ticketing, billing, dispatch and accounting systems.' },
  { icon: 'shield', title: 'Regulatory readiness', body: 'Organize permits, reporting obligations and supporting documentation.' },
  { icon: 'book', title: 'Institutional knowledge', body: 'Capture valuable operational expertise before experienced employees retire.' },
  { icon: 'chat', title: 'Customer responsiveness', body: 'Reduce turnaround times for inquiries, quotes and service requests.' },
  { icon: 'chart', title: 'Operational intelligence', body: 'Bring fragmented data together to support better business decisions.' },
  { icon: 'bolt', title: 'Workflow automation', body: 'Reduce repetitive data entry, emails, approvals and administrative tasks.' },
  { icon: 'code', title: 'Custom software', body: 'Solve problems that existing commercial software doesn’t adequately address.' },
];

const SYSTEMS = ['Scale house', 'Ticketing', 'Billing', 'Dispatch', 'Accounting', 'Permits'];

const MODELS = [
  {
    tag: 'Get direction',
    title: 'Strategic Advisory',
    body: 'Independent guidance on technology investments, vendor selection, AI opportunities, technology roadmaps and modernization priorities.',
    fit: 'You have a decision to make, or a vendor pitch to pressure-test.',
  },
  {
    tag: 'Get it done',
    title: 'Project-Based Execution',
    body: 'Hands-on implementation of integrations, automation, custom software and solutions to specific operational challenges.',
    fit: 'You know the problem and want it solved, start to finish.',
  },
  {
    tag: 'Get a partner',
    title: 'Fractional Technology Office',
    body: 'Ongoing technology leadership, strategic direction and execution without the overhead of building a full internal technology department.',
    fit: 'You want someone accountable for technology, month after month.',
  },
];

const IT_FOCUS = ['Keeping systems operational', 'Supporting employees', 'Managing devices', 'Maintaining infrastructure'];
const OUR_FOCUS = ['Technology strategy', 'Systems connectivity', 'Process improvement', 'AI and intelligent automation', 'Custom software development', 'Technology investment decisions'];

const REALITIES = [
  ['Regulated', 'Permits, reporting and inspections shape every process.'],
  ['Asset-intensive', 'Equipment, sites and uptime drive the economics.'],
  ['Operational first', 'Technology has to work at the scale house, not just the office.'],
  ['Lean teams', 'Few people, many hats, no time for tools that add work.'],
];

const TRELLIS_FLOW: { t: string; d: string; human?: boolean }[] = [
  { t: 'Documentation submitted', d: 'Profiles, analyticals and supporting records' },
  { t: 'Information organized', d: 'Key details pulled together for review' },
  { t: 'Relevant knowledge surfaced', d: 'Site requirements and past decisions, in context' },
  { t: 'Your team reviews and decides', d: 'People stay in control of every approval', human: true },
];

const FAQ = [
  ['Do we have to commit to an ongoing engagement?', 'No. Many relationships start with a single conversation, a focused piece of advice or one project. An ongoing technology office is an option, not a requirement.'],
  ['Does this replace our IT provider?', 'No. Your IT team or managed service provider keeps systems running: devices, networks, help desk and infrastructure. We focus on strategy, connecting systems, automation and custom software, and work alongside them.'],
  ['Do we need to replace our systems?', 'Not necessarily. We start with what you have and only recommend replacing a system when the case is clear. Often the bigger gains come from connecting and improving what’s already there.'],
  ['Do you sell or resell software?', 'We don’t resell other companies’ software, and we recommend what fits your operation. We also build industry-specific software of our own. If anything we’ve built is relevant, or we have a relationship with a vendor we’re evaluating, we tell you up front.'],
  ['We run a single facility. Is this for us?', 'Yes. We work with single sites and multi-facility operators alike, and scope the work to the size of the opportunity.'],
  ['Is regulatory readiness legal or compliance advice?', 'No. We help organize and track the requirements and documentation that affect your sites so they’re easier to act on. Your compliance lead and legal counsel make the decisions.'],
  ['How is it priced?', 'It depends on how we work together. Advisory and projects are scoped up front. A fractional technology office runs on a defined monthly scope, agreed in writing, with larger projects scoped separately.'],
];

export default function EnvironmentalWastePage() {
  const jsonLd = [
    {
      '@type': 'Service',
      '@id': `${SITE_URL}${PATH}#service`,
      name: 'Technology partner for environmental and waste companies',
      serviceType: 'Technology strategy, systems integration, automation, AI and custom software; fractional technology office',
      description: DESCRIPTION,
      url: `${SITE_URL}${PATH}`,
      provider: { '@id': ORG_ID },
      areaServed: { '@type': 'Country', name: 'United States' },
      audience: { '@type': 'BusinessAudience', audienceType: 'Landfill operators, transfer stations, waste haulers, recycling facilities and environmental services companies' },
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
    breadcrumbs([['Home', '/'], ['Solutions', '/solutions'], ['Environmental + waste', PATH]]),
  ];

  return (
    <main className={s.page}>
      <SolutionsNav href={BOOK} cta="enviro-nav" ctaLabel="Book a call" />

      <header className={s.hero}>
        <div className={s.meta}><span>Solutions / Environmental + waste</span><span>For single sites and multi-facility operators</span></div>
        <div className={s.heroGrid}>
          <div>
            <h1 className={x.heroTitle}>You run the operation.<br /><em>We’ll help make the technology work.</em></h1>
            <p className={s.lead}>Your technology partner for smarter, more connected environmental and waste operations. From technology strategy and systems integration to AI, automation and custom software, we bring the expertise you need without the overhead of building an entire technology department.</p>
            <div className={s.ctaRow}>
              <BookLink href={BOOK} cta="enviro-hero">Schedule an Introduction</BookLink>
              <a className={s.btnGhost} href="#possible">Explore What’s Possible ↓</a>
            </div>
            <p className={s.heroNote}>Works alongside your IT team, providers and vendors · No rip-and-replace</p>
          </div>
          <aside className={s.brief} aria-label="Illustrative: what a more connected operation could look like">
            <div className={s.briefTop}><span>Your operation, connected</span><b>Illustrative</b></div>
            <ol className={s.flow}>
              <li>Scale house + ticketing <span>Connected</span></li>
              <li>Billing + accounting <span>In sync</span></li>
              <li>Waste acceptance <span>Streamlined</span></li>
              <li>Permits + reporting <span>Organized</span></li>
              <li>Customer requests <span>Faster</span></li>
              <li>Hard-won know-how <span>Captured</span></li>
            </ol>
          </aside>
        </div>
      </header>

      {(ENV_VIDEO.src || process.env.NODE_ENV !== 'production') && (
        <SectionView name="enviro-video" className={`${s.section} ${s.videoSection}`} id="video" aria-labelledby="video-title">
          <Label>Watch / {ENV_VIDEO.length}</Label>
          <div className={s.head}>
            <h2 id="video-title">Less time fighting technology. <em>More time running the operation.</em></h2>
            <p className={s.body}>A short overview of how we help environmental and waste businesses connect systems, cut administrative work and put new technology to practical use.</p>
          </div>
          <VideoSlot
            event="Environmental video played"
            src={ENV_VIDEO.src}
            poster={ENV_VIDEO.poster}
            captions={ENV_VIDEO.captions}
            length={ENV_VIDEO.length}
            title="WRKSTREAM for environmental and waste businesses"
            placeholder={process.env.NODE_ENV !== 'production'}
          />
        </SectionView>
      )}

      <section className={`${s.section} ${s.soft}`} aria-labelledby="problem-title">
        <Label n="01">Sound familiar?</Label>
        <div className={s.head}>
          <h2 id="problem-title">Operations moved forward.<br /><em>The technology didn’t.</em></h2>
          <p className={s.body}>You know your operation better than anyone. What slows it down usually isn’t the work itself. It’s the systems, paperwork and handoffs around it.</p>
        </div>
        <div className={s.cols3}>
          {PROBLEMS.map((p) => (
            <article key={p.n}>
              <span className={s.num}>{p.n}</span>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </article>
          ))}
        </div>
      </section>

      <SectionView name="enviro-opportunities" className={s.section} id="possible" aria-labelledby="possible-title">
        <Label n="02">What’s possible</Label>
        <div className={s.head}>
          <h2 id="possible-title">What could we help <em>you solve?</em></h2>
          <p className={s.body}>You don’t need to know whether the answer is AI, automation or new software. Start with the problem. These are the kinds of challenges we help operators work through.</p>
        </div>
        <div className={x.opps}>
          {OPPORTUNITIES.map((o) => (
            <article key={o.title} className={x.iconCard}>
              <span className={x.iconBadge}><Icon name={o.icon} /></span>
              <h3>{o.title}</h3>
              <p>{o.body}</p>
            </article>
          ))}
        </div>

        <figure className={x.connect} aria-labelledby="connect-caption" style={{ marginLeft: 0, marginRight: 0, marginBottom: 0 }}>
          <div className={`${x.connectPanel} ${x.connectBefore}`}>
            <div className={x.connectHead}><span>Today, at many operations</span><b>Disconnected</b></div>
            <ul className={x.nodes}>{SYSTEMS.map((n) => <li key={n}>{n}</li>)}</ul>
            <p className={x.connectNote}>Re-keyed by hand, emailed around and reconciled in spreadsheets.</p>
          </div>
          <div className={x.connectArrow} aria-hidden="true">→</div>
          <div className={`${x.connectPanel} ${x.connectAfter}`}>
            <div className={x.connectHead}><span>What’s possible</span><b>Connected</b></div>
            <ul className={x.nodes}>{SYSTEMS.map((n) => <li key={n}>{n}</li>)}</ul>
            <p className={x.connectNote}>Data entered once, shared where it’s needed, with routine steps automated.</p>
          </div>
          <figcaption id="connect-caption" className={s.srOnly}>
            Illustration: scale house, ticketing, billing, dispatch, accounting and permit systems that are disconnected today could share
            information through one connected view.
          </figcaption>
        </figure>
        <p className={s.fine} style={{ marginTop: 24 }}>Illustrative opportunities, not descriptions of completed customer work.</p>
      </SectionView>

      <SectionView name="enviro-models" className={`${s.section} ${s.soft}`} id="engage" aria-labelledby="models-title">
        <Label n="03">How we work together</Label>
        <div className={s.head}>
          <h2 id="models-title">The expertise you need.<br /><em>The way you need it.</em></h2>
          <p className={s.body}>Three ways in, one relationship. Start with advice, a single project or ongoing leadership, and change as your needs change. No long-term commitment required to start a conversation.</p>
        </div>
        <div className={x.models}>
          {MODELS.map((m, i) => (
            <article key={m.title} className={`${x.modelBox} ${i === 2 ? x.modelFeature : ''}`}>
              <span className={x.modelWho}>{m.tag}</span>
              <h3>{m.title}</h3>
              <p>{m.body}</p>
              <p className={x.modelFit}><span>A good fit when</span>{m.fit}</p>
            </article>
          ))}
        </div>
        <p className={x.modelsFoot}>
          <span>However we start:</span>
          {['Understand your operation', 'Agree priorities', 'Deliver', 'Keep improving'].map((t, i) => (
            <span key={t}><i>0{i + 1}</i> {t}{i < 3 && <i aria-hidden="true"> →</i>}</span>
          ))}
        </p>
      </SectionView>

      <section className={`${s.section} ${s.dark}`} aria-labelledby="along-title">
        <Label n="04">Alongside your IT</Label>
        <div className={s.head}>
          <h2 id="along-title">Keep the lights on.<br /><em>Move the business forward.</em></h2>
          <p className={s.body}>Your IT team or managed service provider keeps everything running. We help the business move forward. The two are complementary, and we’re glad to work alongside the people and vendors you already trust.</p>
        </div>
        <div className={x.alongside}>
          <div className={x.alongBox}>
            <span className={x.alongTag}>Your IT team or provider</span>
            <h3>Keeps systems running</h3>
            <ul>{IT_FOCUS.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
          <div className={x.alongPlus} aria-hidden="true">+</div>
          <div className={`${x.alongBox} ${x.alongUs}`}>
            <span className={x.alongTag}>WRKSTREAM</span>
            <h3>Helps the business move forward</h3>
            <ul>{OUR_FOCUS.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </div>
        <p className={s.fine} style={{ marginTop: 32 }}>We don’t provide help desk, cybersecurity monitoring or infrastructure management. We work with the people who do.</p>
      </section>

      <section className={s.section} aria-labelledby="team-title">
        <Label n="05">Who you’ll work with</Label>
        <div className={s.head}>
          <h2 id="team-title">Industry expertise meets <em>technology execution.</em></h2>
          <p className={s.body}>WRKSTREAM brings together environmental and waste industry knowledge, engineering, enterprise product development and modern technology capabilities. We understand what it takes to run a regulated, asset-intensive operation.</p>
        </div>
        <div className={x.team}>
          <article className={x.person}>
            <span className={x.avatar} aria-hidden="true"><Icon name="compass" size={32} /></span>
            <div>
              <span className={x.personRole}>Technology + product leadership</span>
              <h3>We start with the right problem.</h3>
              <p>Technology and product leaders who think in systems: how the pieces fit together, and which use cases are actually worth solving. Nothing gets built just because it can be. Every tool has to earn its place in your operation.</p>
            </div>
          </article>
          <article className={x.person}>
            <span className={`${x.avatar} ${x.avatarAlt}`} aria-hidden="true"><Icon name="truck" size={32} /></span>
            <div>
              <span className={x.personRole}>Operator-side industry expertise</span>
              <h3>We know how the work gets done.</h3>
              <p>Expertise from the operating side of environmental and waste businesses, not just an outside view. That keeps the focus on capabilities that actually move the needle for your people, your customers and your bottom line.</p>
            </div>
          </article>
        </div>
        <div className={x.realities}>
          {REALITIES.map(([t, d]) => (
            <div key={t}><b>{t}</b><span>{d}</span></div>
          ))}
        </div>
      </section>

      {SHOW_TRELLIS && (
        <SectionView name="enviro-trellis" className={`${s.section} ${s.dark}`} id="innovation" aria-labelledby="trellis-title">
          {!TRELLIS.publish && <span className={x.draftFlag}>Draft · hidden on the live site until TRELLIS.publish is on</span>}
          <Label n="06">Industry innovation</Label>
          <div className={s.head}>
            <h2 id="trellis-title">We’re not just advising on what’s possible.<br /><em>We’re building it.</em></h2>
            <p className={s.body}>Our work developing intelligent software for the environmental and waste industry gives us firsthand insight into how AI, automation and connected systems can address complex operational challenges.</p>
          </div>
          <div className={x.trellis}>
            <div>
              <p className={x.trellisMark}><i aria-hidden="true" />Trellis<span className={x.trellisStatus}>In development</span></p>
              <p className={s.body} style={{ marginTop: 24 }}>Trellis is designed to help organizations streamline waste acceptance workflows, access institutional knowledge, evaluate documentation and support more consistent, evidence-based decisions.</p>
              <p className={s.body}>It supports people, not replaces them. Human review and approval stay part of every decision.</p>
            </div>
            <ol className={x.trellisFlow} aria-label="How Trellis is designed to support a waste acceptance review">
              {TRELLIS_FLOW.map((st) => (
                <li key={st.t} className={st.human ? x.trellisHuman : undefined}>
                  <span>{st.t}<small>{st.d}</small></span>
                </li>
              ))}
            </ol>
          </div>
          <p className={s.fine} style={{ marginTop: 32 }}>Trellis is in development. Capabilities described are intended and may change.</p>
        </SectionView>
      )}

      <section className={`${s.section} ${s.soft}`}>
        <Label n={SHOW_TRELLIS ? '07' : '06'}>Questions worth asking</Label>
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
        href={BOOK}
        kicker="Start with a short conversation"
        title={<>What’s holding your <em>operation back?</em></>}
        body="Whether you’re dealing with disconnected systems, repetitive administrative work, aging technology or simply wondering what’s possible with AI and automation, we’d love to hear your perspective. Let’s explore where technology could make a meaningful difference in your business."
        cta="enviro-footer"
        ctaLabel="Schedule a 15-Minute Introduction"
        emailSubject="Environmental + waste technology"
        note="No preparation required. No obligation. Just a conversation about your business and its goals."
      />
      <JsonLd nodes={jsonLd} />
    </main>
  );
}

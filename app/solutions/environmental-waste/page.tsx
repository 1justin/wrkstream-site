import { BOOKING, SITE_URL } from '../config';
import { BookLink, ClosingCta, JsonLd, Label, ORG_ID, SolutionsNav, breadcrumbs, pageMeta } from '../components/chrome';
import Icon, { type IconName } from '../components/Icon';
import s from '../solutions.module.css';
import x from '../industry.module.css';

/*
 * Environmental + waste: a fractional technology office. Positioned as
 * senior technology leadership without the full-time hire. No customer
 * results, statistics or pricing are claimed. Regulatory intelligence is
 * framed as tracking and organizing, never as legal or compliance advice.
 */

const PATH = '/solutions/environmental-waste';
const TITLE = 'Fractional Technology Office for Environmental & Waste Companies | WRKSTREAM';
const DESCRIPTION =
  'Senior technology leadership for environmental and waste companies, without the full-time hire: technology strategy, vendor evaluation, modernization, regulatory intelligence, knowledge management and AI.';
const BOOK = BOOKING.environmental;

export const metadata = pageMeta(PATH, TITLE, DESCRIPTION);

const PROBLEMS = [
  { n: '01', title: 'Systems held together by workarounds', body: 'Routing, billing, scale house and maintenance tools that don’t talk to each other, bridged by spreadsheets and the people who know how to fix them.' },
  { n: '02', title: 'Vendors, and no one to vet them', body: 'Every vendor promises efficiency and AI. Without a senior technical voice on your side, it’s hard to tell a fit from a costly detour.' },
  { n: '03', title: 'Knowledge in a few people’s heads', body: 'How each site, permit and process really works often lives with long-tenured staff. When they’re out, or move on, the business feels it.' },
];

const CAPABILITIES: { icon: IconName; title: string; body: string; outcome: string }[] = [
  { icon: 'compass', title: 'Technology strategy', body: 'A clear picture of your systems, costs and risks, and a prioritized roadmap tied to how your operation makes money.', outcome: 'Invest with confidence' },
  { icon: 'scale', title: 'Vendor evaluation', body: 'Requirements, shortlists, demos run on your terms, reference checks and contract review, so you choose with eyes open.', outcome: 'Fewer costly detours' },
  { icon: 'gear', title: 'Modernization + execution', body: 'We manage projects through rollout: data migration, integrations, testing and training, with vendors held to what they promised.', outcome: 'Projects that land' },
  { icon: 'shield', title: 'Regulatory intelligence', body: 'Track the permits, reporting deadlines and rule changes that affect your sites, and turn them into calendars, checklists and alerts.', outcome: 'Fewer surprises' },
  { icon: 'book', title: 'Institutional knowledge', body: 'Capture how your sites, permits and processes actually work in a searchable, maintained form that doesn’t leave when people do.', outcome: 'Less key-person risk' },
  { icon: 'spark', title: 'AI + automation', body: 'Practical uses of AI and automation in dispatch, customer service, reporting and back office, with sensible guardrails.', outcome: 'Time back for your team' },
];

const STEPS = [
  { n: '01', tag: 'Assess', title: 'Understand where you are', body: 'We map your systems, contracts, costs, risks and pain points, and find the quick wins.' },
  { n: '02', tag: 'Plan', title: 'Agree what matters most', body: 'A prioritized roadmap and budget your leadership team can act on, in plain language.' },
  { n: '03', tag: 'Deliver', title: 'See the work through', body: 'We run vendor selection and manage projects through rollout, so nothing stalls halfway.' },
  { n: '04', tag: 'Lead', title: 'Stay ahead', body: 'Ongoing technology leadership on an agreed monthly scope: planning, reporting and decisions.' },
];

const SYSTEMS = ['Routing + dispatch', 'Billing + customer service', 'Scale house + ticketing', 'Fleet + telematics', 'Maintenance', 'Permits + environmental monitoring', 'Safety + training', 'ERP + accounting'];

const FAQ = [
  ['Do you sell or resell software?', 'No. We work for you, not for a vendor, and recommend what fits your operation. If we ever have a relationship with a vendor we’re evaluating, we tell you up front.'],
  ['Do we need to replace our systems?', 'Not necessarily. We start with what you have and only recommend replacing a system when the case is clear. Often the bigger gains come from connecting and fixing what’s already there.'],
  ['Does this replace our IT provider?', 'No. Your IT provider keeps the lights on: devices, networks and help desk. We set technology direction, choose and manage vendors and lead projects, and work alongside them.'],
  ['Is regulatory intelligence legal or compliance advice?', 'No. We track and organize the requirements that affect your sites and make them easier to act on. Your compliance lead and legal counsel make the decisions.'],
  ['How is it priced?', 'A defined monthly scope, agreed in writing after a short conversation about your priorities. Larger projects are scoped separately, so you always know what you’re paying for.'],
];

export default function EnvironmentalWastePage() {
  const jsonLd = [
    {
      '@type': 'Service',
      '@id': `${SITE_URL}${PATH}#service`,
      name: 'Fractional technology office for environmental and waste companies',
      serviceType: 'Fractional technology leadership',
      description: DESCRIPTION,
      url: `${SITE_URL}${PATH}`,
      provider: { '@id': ORG_ID },
      areaServed: { '@type': 'Country', name: 'United States' },
      audience: { '@type': 'BusinessAudience', audienceType: 'Waste, recycling and environmental services companies' },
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
        <div className={s.meta}><span>Solutions / Environmental + waste</span><span>For owners and operators</span></div>
        <div className={s.heroGrid}>
          <div>
            <h1 className={x.heroTitle}>Senior technology leadership, <em>without the full‑time hire.</em></h1>
            <p className={s.lead}>A fractional technology office for environmental and waste companies. We set direction, choose the right vendors and see the work through, so your systems keep pace with your operations and your regulators.</p>
            <div className={s.ctaRow}>
              <BookLink href={BOOK} cta="enviro-hero">Talk technology with us</BookLink>
              <a className={s.btnGhost} href="#included">See what’s included ↓</a>
            </div>
            <p className={s.heroNote}>Haulers · Recycling + MRFs · Landfill + transfer · Environmental services</p>
          </div>
          <aside className={s.brief} aria-label="What a fractional technology office covers">
            <div className={s.briefTop}><span>Your technology office</span><b>What it covers</b></div>
            <ol className={s.flow}>
              <li>Technology strategy <span>Set</span></li>
              <li>Vendor evaluation <span>Vetted</span></li>
              <li>Modernization <span>Delivered</span></li>
              <li>Regulatory intelligence <span>Tracked</span></li>
              <li>Institutional knowledge <span>Captured</span></li>
              <li>AI + automation <span>Applied</span></li>
            </ol>
          </aside>
        </div>
      </header>

      <section className={s.section}>
        <Label n="01">The problem</Label>
        <div className={s.head}>
          <h2>Operations moved forward.<br /><em>The technology didn’t.</em></h2>
          <p className={s.body}>Most environmental and waste companies are too complex to run on spreadsheets and too lean to justify a full-time technology executive. So decisions get made by vendors, or not at all.</p>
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

      <section className={`${s.section} ${s.soft}`} id="included" aria-labelledby="included-title">
        <Label n="02">What’s included</Label>
        <div className={s.head}>
          <h2 id="included-title">One partner for the whole <em>technology agenda.</em></h2>
          <p className={s.body}>Strategy, vendors, delivery, compliance, knowledge and AI, led by one experienced operator who learns your business, instead of six disconnected consultants.</p>
        </div>
        <div className={x.grid3}>
          {CAPABILITIES.map((c) => (
            <article key={c.title} className={x.iconCard}>
              <span className={x.iconBadge}><Icon name={c.icon} /></span>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
              <span className={s.outcome}>→ {c.outcome}</span>
            </article>
          ))}
        </div>
        <p className={s.fine} style={{ marginTop: 32 }}>Systems we work across: {SYSTEMS.join(' · ')}.</p>
      </section>

      <section className={`${s.section} ${s.dark}`} aria-labelledby="how-title">
        <Label n="03">How it works</Label>
        <div className={s.head}>
          <h2 id="how-title">From scattered systems to <em>a clear plan, delivered.</em></h2>
          <p className={s.body}>We start by understanding your operation, then stay on to make sure the plan actually happens.</p>
        </div>
        <div className={s.cols4}>
          {STEPS.map((st) => (
            <article key={st.n}>
              <span className={s.num}>{st.n} / {st.tag.toUpperCase()}</span>
              <h3>{st.title}</h3>
              <p style={{ color: '#b4bac4' }}>{st.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={s.section} aria-labelledby="compare-title">
        <Label n="04">Why fractional</Label>
        <div className={s.head}>
          <h2 id="compare-title">Executive judgment, <em>sized to your business.</em></h2>
          <p className={s.body}>You get the experience of a senior technology leader for the hours your business actually needs, with no long search and no vendor agenda.</p>
        </div>
        <div className={x.compareWrap}>
          <table className={x.compare}>
            <caption className={s.srOnly}>Comparison of a full-time technology executive, a WRKSTREAM fractional technology office and vendor-led projects</caption>
            <thead>
              <tr>
                <th scope="col"><span className={s.srOnly}>Consideration</span></th>
                <th scope="col">Full-time executive</th>
                <th scope="col" className={x.us}>Fractional technology office</th>
                <th scope="col">Vendor-led projects</th>
              </tr>
            </thead>
            <tbody>
              <tr><th scope="row">Cost</th><td>Full salary, benefits and recruiting</td><td className={x.us}>A defined monthly scope</td><td>Often buried in project fees</td></tr>
              <tr><th scope="row">Getting started</th><td>A long search and hire</td><td className={x.us}>As soon as scope is agreed</td><td>Tied to one project</td></tr>
              <tr><th scope="row">Whose side</th><td>Yours</td><td className={x.us}>Yours, and vendor-neutral</td><td>The vendor’s products</td></tr>
              <tr><th scope="row">Breadth</th><td>One person’s background</td><td className={x.us}>Strategy, vendors, delivery, compliance, AI</td><td>Limited to their platform</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className={`${s.section} ${s.soft}`}>
        <Label n="05">Questions worth asking</Label>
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
        title={<>Let’s get your technology <em>working for you.</em></>}
        body="Tell us what’s slowing your operation down, what you’re being sold and what you’re unsure about. We’ll give you an honest view, whether or not we work together."
        cta="enviro-footer"
        ctaLabel="Talk technology with us"
        emailSubject="Fractional technology office"
      />
      <JsonLd nodes={jsonLd} />
    </main>
  );
}

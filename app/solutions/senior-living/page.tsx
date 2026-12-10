import { BOOKING, SITE_URL } from '../config';
import { BookLink, ClosingCta, JsonLd, Label, ORG_ID, SolutionsNav, breadcrumbs } from '../components/chrome';
import Ecosystem from '../components/Ecosystem';
import Icon, { type IconName } from '../components/Icon';
import SectionView from '../components/SectionView';
import s from '../solutions.module.css';
import x from '../industry.module.css';

/*
 * Senior living: "Project Move In", a managed resident move-in and
 * relocation service. Brief: WRKSTREAM_Senior_Living_Landing_Page_Brief.md.
 *
 * Copy rules from the brief: proposed-service language, no statistics,
 * customer results, pricing, provider-coverage or integration claims.
 * WelcomeHome is named only as an example CRM. Residents keep provider
 * choice and paid referral relationships are disclosed.
 */

const PATH = '/solutions/senior-living';
const TITLE = 'Senior Living Resident Move-in & Relocation Management | WRKSTREAM';
const DESCRIPTION =
  'Simplify resident relocation with a managed move-in coordination solution designed to reduce administrative work, connect residents with service providers and improve community visibility.';
const BOOK = BOOKING.seniorLiving;

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH, images: [{ url: '/og.jpg', width: 1731, height: 909, alt: 'WRKSTREAM' }] },
  twitter: { card: 'summary_large_image' as const, title: TITLE, description: DESCRIPTION, images: ['/og.jpg'] },
};

const OUTCOMES: { icon: IconName; title: string; body: string }[] = [
  { icon: 'clock', title: 'Faster coordination', body: 'Reduce waiting, manual handoffs and unnecessary follow-up calls.' },
  { icon: 'heart', title: 'Better resident experiences', body: 'Personalized guidance throughout the transition.' },
  { icon: 'eye', title: 'Greater visibility', body: 'Understand where residents are in their move-in journey and what needs attention.' },
  { icon: 'wallet', title: 'Lower financial commitment', body: 'A model designed around service provider referrals rather than recurring software licensing.' },
];

const STEPS = [
  { title: 'Introduce your resident', body: 'Your team starts a handoff through an agreed intake process, which can connect to your existing CRM.' },
  { title: 'Personalize the transition', body: 'We capture each resident’s needs, preferences, timing and service requirements to create a move-in plan.' },
  { title: 'Connect and coordinate', body: 'Residents connect with appropriate providers, and we coordinate next steps and follow up on anything outstanding.' },
  { title: 'Stay informed', body: 'Your staff see progress, upcoming milestones and anything that needs attention.' },
];

const SERVICES: { icon: IconName; title: string; body: string }[] = [
  { icon: 'truck', title: 'Moving services', body: 'Local and long-distance relocation.' },
  { icon: 'shrink', title: 'Downsizing and organizing', body: 'Preparing for a smaller living space.' },
  { icon: 'box', title: 'Packing and unpacking', body: 'Simplifying the physical transition.' },
  { icon: 'gift', title: 'Estate and donation services', body: 'Finding new homes for belongings.' },
  { icon: 'home', title: 'Home sale preparation', body: 'Connecting residents with appropriate resources and professionals, where permitted.' },
  { icon: 'key', title: 'Move-in preparation', body: 'Helping residents settle into their new home.' },
];

const FAQ = [
  ['Do we need to change our CRM or add a new system?', 'No. Project Move In is designed to work alongside the CRM and processes you already use. Resident handoffs can start with a simple form or email, and we explore a connection to your CRM where your vendor allows it.'],
  ['Who runs it day to day?', 'We do. We configure the workflow around your community and manage it. Automation supports intake, reminders, matching, follow-up and escalation, and our team handles exceptions, so your staff aren’t administering another platform.'],
  ['Do residents have to use your providers?', 'No. Residents always choose their own providers. Where a participating provider pays a referral fee, that relationship is disclosed to the resident, and it doesn’t decide which providers we suggest.'],
  ['How is it paid for?', 'The proposed model is a one-time implementation for your community, with ongoing operations designed to be supported by participating relocation providers. Final terms are agreed in writing with each community.'],
  ['What resident information do you handle?', 'Only what’s needed to plan and coordinate a move, as agreed with your community before anything starts. Please don’t share resident personal or health information through this website.'],
];

function Timeline() {
  const steps: { t: string; d: string; state: 'done' | 'now' | 'next' | 'home' }[] = [
    { t: 'Deposit received', d: 'Resident introduced by your team', state: 'done' },
    { t: 'Move-in plan created', d: 'Needs, timing and preferences', state: 'done' },
    { t: 'Providers connected', d: 'Moving, downsizing, packing', state: 'now' },
    { t: 'Moving week', d: 'Coordinated and confirmed', state: 'next' },
    { t: 'Welcome home', d: 'Settled in, on schedule', state: 'home' },
  ];
  return (
    <aside className={x.timeline} aria-label="Illustrative move-in journey">
      <div className={x.timelineTop}><span>Move-in journey</span><b>Illustrative</b></div>
      <ol>
        {steps.map((st) => (
          <li key={st.t}>
            <span className={`${x.dot} ${st.state === 'done' ? x.dotDone : ''} ${st.state === 'home' ? x.dotHome : ''}`} aria-hidden="true">
              {st.state === 'done' ? '✓' : st.state === 'home' ? <Icon name="home" size={16} /> : st.state === 'now' ? '•' : ''}
            </span>
            <div>
              <b>{st.t}{st.state === 'now' && <span className={s.srOnly}> (in progress)</span>}</b>
              <small>{st.d}</small>
            </div>
          </li>
        ))}
      </ol>
      <p className={x.timelineFoot}>Your team can see where every incoming resident stands, without chasing updates.</p>
    </aside>
  );
}

export default function SeniorLivingPage() {
  const jsonLd = [
    {
      '@type': 'Service',
      '@id': `${SITE_URL}${PATH}#service`,
      name: 'Project Move In: resident move-in and relocation management',
      serviceType: 'Managed resident relocation and move-in coordination for senior living communities',
      description: DESCRIPTION,
      url: `${SITE_URL}${PATH}`,
      provider: { '@id': ORG_ID },
      areaServed: { '@type': 'Country', name: 'United States' },
      audience: { '@type': 'BusinessAudience', audienceType: 'Independent living, continuing care and life plan communities' },
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
    breadcrumbs([['Home', '/'], ['Solutions', '/solutions'], ['Senior living', PATH]]),
  ];

  return (
    <main className={s.page}>
      <SolutionsNav href={BOOK} cta="senior-nav" ctaLabel="Book a call" />

      {/* A. Hero */}
      <header className={s.hero}>
        <div className={s.meta}><span>Project Move In / Resident relocation &amp; move-in management</span><span>For senior living communities</span></div>
        <div className={s.heroGrid}>
          <div>
            <h1 className={x.heroTitle}>A better move‑in experience.<br /><em>Less work for your team.</em></h1>
            <p className={s.lead}>Simplify the journey from deposit to move-in with a managed relocation solution that connects incoming residents, families, community staff and service providers.</p>
            <div className={s.ctaRow}>
              <BookLink href={BOOK} cta="senior-hero">Schedule an introduction</BookLink>
              <a className={s.btnGhost} href="#how-it-works">See how it works ↓</a>
            </div>
            <p className={s.heroNote}>We set it up · We manage it · Your residents and team benefit</p>
          </div>
          <Timeline />
        </div>
      </header>

      {/* B. Four outcomes */}
      <section className={`${s.section} ${s.soft}`} aria-labelledby="outcomes-title">
        <Label n="01">What changes</Label>
        <h2 id="outcomes-title" className={s.srOnly}>Intended outcomes</h2>
        <div className={x.outcomes}>
          {OUTCOMES.map((o) => (
            <article key={o.title} className={x.iconCard}>
              <span className={x.iconBadge}><Icon name={o.icon} /></span>
              <h3>{o.title}</h3>
              <p>{o.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* C. The problem */}
      <section className={s.section}>
        <Label n="02">The problem</Label>
        <div className={s.head}>
          <h2>Moving should be exciting.<br /><em>Not overwhelming.</em></h2>
          <div>
            <p className={s.body}>Moving into a senior living community is a significant life transition. Between downsizing, organizing, preparing a home for sale, coordinating movers and managing timelines, residents and their families face dozens of decisions.</p>
            <p className={s.body}>Meanwhile, community staff are often left coordinating activities outside their core responsibilities, relying on emails, spreadsheets, phone calls and third parties for updates.</p>
            <p className={s.body} style={{ color: 'var(--ink)', fontWeight: 650 }}>Project Move In brings that experience together, so your team can focus on welcoming residents.</p>
          </div>
        </div>
      </section>

      {/* D. How it works (centerpiece) */}
      <SectionView name="senior-workflow" className={`${s.section} ${s.soft}`} id="how-it-works" aria-labelledby="how-title">
        <Label n="03">How it works</Label>
        <div className={s.head}>
          <h2 id="how-title">One connected <em>move‑in experience.</em></h2>
          <p className={s.body}>From the first resident handoff to move-in day, we configure and manage a workflow designed around your community.</p>
        </div>

        <figure className={x.flowWrap} aria-labelledby="flow-caption" style={{ margin: 0 }}>
          <div className={x.flowNode}>
            <span className={x.flowTag}>Your community</span>
            <b>Your CRM or a simple intake</b>
            <span>Your team introduces an incoming resident.</span>
          </div>
          <div className={x.flowArrow} aria-hidden="true"><span>→</span></div>
          <div className={x.flowPanel}>
            <div className={x.flowPanelHead}><strong>Project Move In</strong><span>Managed by WRKSTREAM</span></div>
            <ol className={x.flowSteps}>
              <li>Personalized resident intake</li>
              <li>Move-in plan and service needs</li>
              <li>Provider matching and referrals</li>
              <li>Coordination and follow-up</li>
              <li>Move-in readiness and progress</li>
            </ol>
            <div className={x.flowPeople}>
              <span>Automation</span> intake, reminders, matching, follow-up <span>Our team</span> exceptions and escalation
            </div>
          </div>
          <p className={x.flowReturn}>Progress updates flow back to your team</p>
          <figcaption id="flow-caption" className={s.srOnly}>
            Your community’s CRM or a simple intake hands an incoming resident to the Project Move In workflow, managed by
            WRKSTREAM: personalized intake, a move-in plan, provider matching and referrals, coordination and follow-up,
            then move-in readiness. Progress updates flow back to your team throughout.
          </figcaption>
        </figure>

        <div className={s.cols4} style={{ marginTop: 64 }}>
          {STEPS.map((st, i) => (
            <article key={st.title}>
              <span className={s.num}>Step 0{i + 1}</span>
              <h3>{st.title}</h3>
              <p>{st.body}</p>
            </article>
          ))}
        </div>

        <div className={`${x.grid3} ${x.who}`}>
          <article><span className={x.whoTag}>For residents + families</span><h3>Guidance and choice</h3><p>A clear plan, timely reminders and help finding the right services, with the final say always theirs.</p></article>
          <article><span className={x.whoTag}>For service providers</span><h3>Qualified referrals</h3><p>Introductions to residents who need their services, with the context to help well.</p></article>
          <article><span className={x.whoTag}>For community staff</span><h3>Visibility, fewer tasks</h3><p>Know where each incoming resident stands without chasing emails, calls and spreadsheets.</p></article>
        </div>
      </SectionView>

      {/* E. Service categories */}
      <section className={s.section} aria-labelledby="services-title">
        <Label n="04">Services</Label>
        <div className={s.head}>
          <h2 id="services-title">Support for every part <em>of the move.</em></h2>
          <p className={s.body}>Connect incoming residents with relevant relocation services based on their individual needs. Residents always choose their own providers.</p>
        </div>
        <div className={x.grid3}>
          {SERVICES.map((sv) => (
            <article key={sv.title} className={x.iconCard}>
              <span className={x.iconBadge}><Icon name={sv.icon} /></span>
              <h3>{sv.title}</h3>
              <p>{sv.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* F. Existing systems */}
      <section className={`${s.section} ${s.dark}`} aria-labelledby="systems-title">
        <Label n="05">Your existing systems</Label>
        <div className={s.head}>
          <h2 id="systems-title">Built around your community.<br /><em>Not the other way around.</em></h2>
          <div>
            <p className={s.body}>Keep the technology you already use. Project Move In is designed to complement your existing CRM, sales process and community operations. Whether you use WelcomeHome, another senior living CRM or a more traditional intake process, we work with your team to set up a resident handoff that fits how you operate.</p>
            <p className={s.body}>WRKSTREAM handles configuration, workflow management and ongoing technology support.</p>
          </div>
        </div>
        <Ecosystem
          inHead="Your community today"
          inputs={[
            ['Your CRM', 'WelcomeHome or another system'],
            ['Simple intake', 'A form or an email handoff'],
            ['Sales + move-in team', 'Deposits and timelines'],
          ]}
          coreTag="Managed by WRKSTREAM"
          coreTitle={['Project', 'Move In']}
          coreBody="Configured around your community, run by our team, with nothing new for your staff to administer."
          coreChips={['Setup', 'Workflow', 'Support']}
          outHead="Resident + family experience"
          outputs={[
            ['A personal move-in plan', 'Needs, timing and preferences'],
            ['Help finding services', 'With the choice always theirs'],
            ['Proactive follow-up', 'Fewer loose ends before move-in'],
          ]}
          caption="Your community’s CRM, simple intake and sales and move-in team hand residents to Project Move In, which WRKSTREAM manages, giving residents and families a personal move-in plan, help finding services and proactive follow-up. Progress information returns to your community."
          footnote="↺ Progress and milestones return to your community"
        />
        <p className={s.fine} style={{ marginTop: 40 }}>WelcomeHome is named as an example of a senior living CRM, not a partnership or a confirmed integration. Initial handoffs can use a form, email or another agreed process.</p>
      </section>

      {/* G. Commercial model */}
      <section className={`${s.section} ${s.soft}`} aria-labelledby="model-title">
        <Label n="06">How it’s funded</Label>
        <div className={s.head}>
          <h2 id="model-title">Better outcomes, without another <em>expensive software subscription.</em></h2>
          <p className={s.body}>Traditional technology can add licensing costs, training and administration. Our proposed model is different: a one-time community implementation, with ongoing operations designed to be supported by participating relocation service providers.</p>
        </div>
        <div className={x.model}>
          <article className={x.modelCard}>
            <span className={x.modelWho}>Your community</span>
            <h3>One-time setup</h3>
            <p>Configuration, branding, workflow setup and onboarding for your team.</p>
          </article>
          <article className={`${x.modelCard} ${x.modelOngoing}`}>
            <span className={x.modelWho}>Ongoing operations</span>
            <h3>Referral-funded</h3>
            <p>Designed to be supported by participating service providers, with every referral relationship disclosed to residents.</p>
          </article>
        </div>
        <p className={x.modelLine}>No per-seat licensing · No additional software for your team to administer</p>
        <p className={s.fine}>Commercial terms are agreed in writing with each community. Residents always choose their own providers, and paid referral relationships never decide which providers are suggested.</p>
      </section>

      {/* H. Why WRKSTREAM */}
      <section className={s.section} aria-labelledby="why-title">
        <Label n="07">Why WRKSTREAM</Label>
        <div className={s.head}>
          <h2 id="why-title">Industry experience. Modern technology.<br /><em>A hands-on partner.</em></h2>
          <div>
            <p className={s.body}>WRKSTREAM combines firsthand experience developing senior relocation technology with expertise in product development, intelligent automation and business operations.</p>
            <p className={s.body}>We understand the complexities of resident transitions, and we believe technology should simplify the experience for everyone involved, not add another layer of administrative work.</p>
            <p className={s.body} style={{ color: 'var(--ink)', fontWeight: 650 }}>We don’t just deliver software. We design, implement and manage solutions around the way your community operates.</p>
          </div>
        </div>
      </section>

      <section className={`${s.section} ${s.soft}`}>
        <Label n="08">Questions worth asking</Label>
        <div className={s.head}>
          <h2>Straight <em>answers.</em></h2>
          <p className={s.body}>If your question isn’t here, bring it to the introduction.</p>
        </div>
        <div className={s.faq}>
          {FAQ.map(([q, a]) => (
            <details key={q}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </div>
      </section>

      {/* I. Final CTA */}
      <ClosingCta
        href={BOOK}
        kicker="Explore what’s possible · No commitment required"
        title={<>Let’s make moving in <em>easier.</em></>}
        body="Whether you’re welcoming a handful of new residents each month or preparing for a major community expansion, we’d love to explore how we can simplify the experience for your residents and your team."
        cta="senior-footer"
        ctaLabel="Schedule an introduction"
        emailSubject="Project Move In"
      />
      <JsonLd nodes={jsonLd} />
    </main>
  );
}
